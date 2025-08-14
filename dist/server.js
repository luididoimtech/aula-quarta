"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const port = 3000;
app.listen(port, () => {
    console.log("Api iniciada na porta: " + port);
});
//http://localhost:3000/index
app.get('/index', (req, res) => {
    res.send('OFERTAS MM!!!!!!!    CHEGA MAIS QUERO MEU EMPREGO');
});
//# sourceMappingURL=server.js.map