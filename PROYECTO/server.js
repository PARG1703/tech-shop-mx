const express = require('express');
const sql = require('mssql');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const cors = require('cors');
const path = require('path');
const fs = require('fs'); 
const multer = require('multer');
const session = require('express-session');

const app = express();

// 1. Configuración de Middlewares
app.use(cors({
    origin: 'http://localhost:5173', // Permite React
    credentials: true // Permite cookies de sesión
}));
app.use(express.json());

// 2. Configuración de la conexión a SQL Server
const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    options: {
        encrypt: true,
        trustServerCertificate: true // Requerido para entorno local
    }
};

const poolPromise = new sql.ConnectionPool(dbConfig)
    .connect()
    .then(pool => {
        console.log('✅ Conectado a SQL Server');
        return pool;
    })
    .catch(err => console.error('❌ Error de conexión SQL:', err));

// 3. Configuración de Sesiones
app.use(session({
    secret: 'secreto_tech_shop',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 } // 24 horas
}));

// 4. Configuración de Multer (Subida de Imágenes)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = './uploads';
        if (!fs.existsSync(dir)) fs.mkdirSync(dir);
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage });

// Hacer públicas las carpetas de imágenes
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/img', express.static(path.join(__dirname, 'Img')));

// ==========================================
// RUTAS DE AUTENTICACIÓN (USUARIOS)
// ==========================================

app.post('/api/login', async (req, res) => {
    const { identificador, password } = req.body;
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('identificador', sql.VarChar, identificador)
            .query('SELECT * FROM usuarios WHERE contacto = @identificador OR username = @identificador');
        
        if (result.recordset.length === 0) {
            return res.status(401).json({ success: false, message: 'Credenciales incorrectas' });
        }

        const user = result.recordset[0];
        const match = await bcrypt.compare(password, user.password);
        
        if (match) {
            req.session.userId = user.id;
            res.json({ success: true, user: user.username, rol: user.rol });
        } else {
            res.status(401).json({ success: false, message: 'Contraseña incorrecta' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Error en el servidor' });
    }
});

app.post('/api/registro', async (req, res) => {
    const { contacto, nombre_completo, username, pais, ciudad, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const pool = await poolPromise;
        
        await pool.request()
            .input('contacto', sql.VarChar, contacto)
            .input('nombre', sql.VarChar, nombre_completo)
            .input('username', sql.VarChar, username)
            .input('pais', sql.VarChar, pais)
            .input('ciudad', sql.VarChar, ciudad)
            .input('pass', sql.VarChar, hashedPassword)
            .query(`INSERT INTO usuarios (contacto, nombre_completo, username, pais, ciudad, password) 
                    VALUES (@contacto, @nombre, @username, @pais, @ciudad, @pass)`);
                    
        res.json({ success: true, message: 'Usuario registrado' });
    } catch (error) {
        res.status(500).json({ error: 'Error al registrar. El usuario o correo ya existe.' });
    }
});

app.get('/api/perfil', async (req, res) => {
    if (!req.session.userId) return res.status(401).json({ error: 'No autorizado' });
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('id', sql.Int, req.session.userId)
            .query('SELECT nombre_completo, contacto, username, pais, ciudad, calle, numero_ext, colonia, codigo_postal FROM usuarios WHERE id = @id');
        res.json(result.recordset[0]);
    } catch (error) {
        res.status(500).json({ error: 'Error BD' });
    }
});

// ==========================================
// RUTAS DE PRODUCTOS (CRUD)
// ==========================================

app.get('/api/productos', async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM productos');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener productos' });
    }
});

app.post('/api/admin/productos', async (req, res) => {
    const { nombre, categoria, marca, estado, precio, descripcion, imagen } = req.body;
    try {
        const pool = await poolPromise;
        await pool.request()
            .input('nombre', sql.VarChar, nombre)
            .input('cat', sql.VarChar, categoria)
            .input('marca', sql.VarChar, marca)
            .input('estado', sql.VarChar, estado)
            .input('precio', sql.Decimal(10,2), precio)
            .input('desc', sql.Text, descripcion)
            .input('img', sql.VarChar, imagen || 'https://via.placeholder.com/300')
            .query(`INSERT INTO productos (nombre, categoria, marca, estado, precio, descripcion, imagen) 
                    VALUES (@nombre, @cat, @marca, @estado, @precio, @desc, @img)`);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Error al crear producto' });
    }
});

app.put('/api/admin/productos/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, precio, estado, imagen, descripcion } = req.body;
    try {
        const pool = await poolPromise;
        await pool.request()
            .input('id', sql.Int, id)
            .input('nombre', sql.VarChar, nombre)
            .input('precio', sql.Decimal(10,2), precio)
            .input('estado', sql.VarChar, estado)
            .input('img', sql.VarChar, imagen)
            .input('desc', sql.Text, descripcion)
            .query(`UPDATE productos SET nombre = @nombre, precio = @precio, estado = @estado, imagen = @img, descripcion = @desc WHERE id = @id`);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Error al actualizar producto' });
    }
});

app.delete('/api/admin/productos/:id', async (req, res) => {
    try {
        const pool = await poolPromise;
        await pool.request().input('id', sql.Int, req.params.id).query('DELETE FROM productos WHERE id = @id');
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Error al eliminar producto' });
    }
});

app.post('/api/upload', upload.single('imagen'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No se subió archivo' });
    const imageUrl = `http://localhost:3000/uploads/${req.file.filename}`;
    res.json({ success: true, url: imageUrl });
});

// ==========================================
// RUTAS DE PERSONAL (EMPLEADOS)
// ==========================================

app.get('/api/admin/personal', async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM personal');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener personal' });
    }
});

app.post('/api/admin/personal', async (req, res) => {
    const { nombre, puesto, telefono, correo } = req.body;
    try {
        const pool = await poolPromise;
        await pool.request()
            .input('nombre', sql.VarChar, nombre)
            .input('puesto', sql.VarChar, puesto)
            .input('telefono', sql.VarChar, telefono)
            .input('correo', sql.VarChar, correo)
            .query('INSERT INTO personal (nombre, puesto, telefono, correo) VALUES (@nombre, @puesto, @telefono, @correo)');
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Error al agregar personal' });
    }
});

app.delete('/api/admin/personal/:id', async (req, res) => {
    try {
        const pool = await poolPromise;
        await pool.request().input('id', sql.Int, req.params.id).query('DELETE FROM personal WHERE id = @id');
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Error al eliminar personal' });
    }
});

// ==========================================
// RUTAS DE REPARACIONES (CLIENTE Y ADMIN)
// ==========================================

app.post('/api/solicitar-reparacion', async (req, res) => {
    const { tipo_dispositivo, modelo, descripcion } = req.body;
    const userId = req.session.userId || null;
    const fallaCompleta = `Modelo: ${modelo} | Falla: ${descripcion}`;
    
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('uid', sql.Int, userId)
            .input('tipo', sql.VarChar, tipo_dispositivo)
            .input('falla', sql.Text, fallaCompleta)
            .query(`INSERT INTO solicitudes_reparacion (user_id, tipo_dispositivo, descripcion_falla) 
                    OUTPUT INSERTED.id VALUES (@uid, @tipo, @falla)`);
        res.json({ success: true, id: result.recordset[0].id });
    } catch (err) {
        res.status(500).json({ error: 'Error al guardar solicitud' });
    }
});

// Obtener reparaciones (Admin) - AHORA CON EL NOMBRE DEL TÉCNICO
app.get('/api/admin/reparaciones', async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query(`
            SELECT r.*, u.nombre_completo AS cliente, p.nombre AS trabajador
            FROM solicitudes_reparacion r 
            LEFT JOIN usuarios u ON r.user_id = u.id 
            LEFT JOIN personal p ON r.trabajador_id = p.id
            ORDER BY r.fecha_solicitud DESC
        `);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener reparaciones' });
    }
});

// Actualizar reparación (Admin) - AHORA ACEPTA estado Y trabajador_id
app.put('/api/admin/reparaciones/:id', async (req, res) => {
    const { estado, trabajador_id } = req.body;
    try {
        const pool = await poolPromise;
        await pool.request()
            .input('id', sql.Int, req.params.id)
            .input('estado', sql.VarChar, estado)
            .input('trabajador', sql.Int, trabajador_id || null)
            .query('UPDATE solicitudes_reparacion SET estado = @estado, trabajador_id = @trabajador WHERE id = @id');
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Error al actualizar' });
    }
});

// ==========================================
// RUTAS DEL CARRITO Y CHECKOUT
// ==========================================

app.post('/api/carrito/add', async (req, res) => {
    if (!req.session.userId) return res.status(401).json({ error: 'No logueado' });
    const { producto_id } = req.body;
    try {
        const pool = await poolPromise;
        const check = await pool.request()
            .input('uid', sql.Int, req.session.userId)
            .input('pid', sql.Int, producto_id)
            .query('SELECT * FROM carrito WHERE user_id = @uid AND producto_id = @pid');
        
        if (check.recordset.length === 0) {
            await pool.request()
                .input('uid', sql.Int, req.session.userId)
                .input('pid', sql.Int, producto_id)
                .query('INSERT INTO carrito (user_id, producto_id) VALUES (@uid, @pid)');
        }
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Error en BD' });
    }
});

app.get('/api/carrito', async (req, res) => {
    if (!req.session.userId) return res.status(401).json({ error: 'No autorizado' });
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('uid', sql.Int, req.session.userId)
            .query(`SELECT p.*, c.id as cart_id FROM productos p 
                    INNER JOIN carrito c ON p.id = c.producto_id 
                    WHERE c.user_id = @uid`);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: 'Error BD' });
    }
});

app.delete('/api/carrito/remove/:id', async (req, res) => {
    if (!req.session.userId) return res.status(401).json({ error: 'No autorizado' });
    try {
        const pool = await poolPromise;
        await pool.request().input('id', sql.Int, req.params.id).query('DELETE FROM carrito WHERE id = @id');
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Error BD' });
    }
});

// REALIZAR COMPRA (CHECKOUT)
app.post('/api/carrito/checkout', async (req, res) => {
    if (!req.session.userId) return res.status(401).json({ error: 'No logueado' });
    const userId = req.session.userId;
    try {
        const pool = await poolPromise;
        
        // 1. Obtener productos del carrito para calcular total
        const cartItems = await pool.request().input('uid', sql.Int, userId)
            .query('SELECT p.id, p.nombre, p.precio FROM productos p INNER JOIN carrito c ON p.id = c.producto_id WHERE c.user_id = @uid');
        
        if (cartItems.recordset.length === 0) return res.status(400).json({ error: 'Carrito vacío' });

        let total = 0;
        cartItems.recordset.forEach(item => { total += parseFloat(item.precio); });

        // 2. Crear la Orden
        const orderResult = await pool.request()
            .input('uid', sql.Int, userId)
            .input('total', sql.Decimal(10,2), total)
            .query('INSERT INTO ordenes (user_id, total, direccion_envio) OUTPUT INSERTED.id VALUES (@uid, @total, \'Dirección Pendiente\')');
        
        const orderId = orderResult.recordset[0].id;

        // 3. Insertar Detalles de la orden
        for (let item of cartItems.recordset) {
            await pool.request()
                .input('oid', sql.Int, orderId)
                .input('pid', sql.Int, item.id)
                .input('nombre', sql.VarChar, item.nombre)
                .input('precio', sql.Decimal(10,2), item.precio)
                .query('INSERT INTO orden_detalles (orden_id, producto_id, nombre_producto, precio_unitario) VALUES (@oid, @pid, @nombre, @precio)');
        }

        // 4. Vaciar el carrito
        await pool.request().input('uid', sql.Int, userId).query('DELETE FROM carrito WHERE user_id = @uid');
        
        res.json({ success: true, ordenId: orderId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error en checkout' });
    }
});

// OBTENER COMPRAS (ADMIN)
app.get('/api/admin/compras', async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query(`
            SELECT o.id, o.total, o.estado, o.fecha_orden, u.nombre_completo AS cliente
            FROM ordenes o
            LEFT JOIN usuarios u ON o.user_id = u.id
            ORDER BY o.fecha_orden DESC
        `);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener compras' });
    }
});

// OBTENER COMPRAS (CLIENTE)
app.get('/api/mis-compras', async (req, res) => {
    if (!req.session.userId) return res.status(401).json({ error: 'No autorizado' });
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('uid', sql.Int, req.session.userId)
            .query(`SELECT o.id, o.total, o.estado, o.fecha_orden 
                    FROM ordenes o 
                    WHERE o.user_id = @uid ORDER BY o.fecha_orden DESC`);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener compras' });
    }
});

// ==========================================
// SERVIR EL FRONTEND (React Build) 
// SIEMPRE AL FINAL
// ==========================================
app.use(express.static(path.join(__dirname, 'client/dist')));
app.get('/*splat', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/dist', 'index.html'));
});

// ==========================================
// INICIO DEL SERVIDOR
// ==========================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => console.log(`🚀 Servidor listo en el puerto ${PORT}`));