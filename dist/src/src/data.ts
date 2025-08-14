import { isPrefixUnaryExpression } from "typescript";

const  nomeProduto:string = 'peixe';
const  precoProduto:number = 10.00;
const emEstoque:boolean = true;
const categorias: string [] = ['agua doce', 'salgada', 'lagos' ];
enum StatusPerdido {
    Pendente = 'Pendente',
    Processando = "Processando",
    Entregue = "Entregue",
Cancelado = "Cancelado"
}
function formatarInfoProduto (nome: string, preco: number) : string {
 return 'o produto ${nome} custa R$ ${preco.toFixed(2)}'; 
}
const mensagem = formatarInfoProduto (nomeProduto, precoProduto);
console.log (mensagem);
console.log ('Em estoque?', emEstoque);
console.log ("Categoria:", categorias);
console.log ("Status pedido", StatusPerdido.Processando);
