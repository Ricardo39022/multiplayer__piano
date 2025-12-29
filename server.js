const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

io.on('connection', (socket) => {
  // Transmite notas tocadas para todos os outros
  socket.on('n', (n) => socket.broadcast.emit('n', n)); 
  
  // Gerencia chat e comandos
  socket.on('m', (data) => {
    if (data.cmd === '$crash') io.emit('c'); // Emite comando de crash global
    else io.emit('m', data); // Emite mensagem de chat
  });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => console.log('Servidor rodando'));
