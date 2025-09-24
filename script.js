
const produtos = [
    { codigo: 'nike01', nome: 'Nike Air Max 90', preco: 799.90, img: 'https://imgnike-a.akamaihd.net/360x360/01640757A1.jpg' },
    { codigo: 'add01', nome: 'Adidas Ultraboost', preco: 899.90, img: 'https://assets.adidas.com/images/w_1880,f_auto,q_auto/56d52d9f238343a6ab63ae9800d42dff_9366/HQ0965_06_standard.jpg' },
    { codigo: 'puma01', nome: 'Puma RS-X', preco: 549.90, img: 'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/390933/01/sv01/fnd/SEA/fmt/png/RS-X-Efekt-Track-Meet-Sneakers' },
    { codigo: 'vans01', nome: 'Vans Old Skool', preco: 399.90, img: 'https://tse4.mm.bing.net/th/id/OIP.lNVba4c_yXBOb6Nhgzu0oAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { codigo: 'nb01', nome: 'New Balance 550', preco: 749.90, img: 'https://th.bing.com/th/id/OPHS.0JtbHezsaeQomg474C474?w=300&h=300&o=5&pid=21.1' },
    { codigo: 'asics01', nome: 'Asics Gel-Lyte III', preco: 699.90, img: 'https://tse2.mm.bing.net/th/id/OIP.Z4fSxBUHO-ONNkmXsygAcgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { codigo: 'rbk01', nome: 'Reebok Club C 85', preco: 499.90, img: 'https://tse3.mm.bing.net/th/id/OIP.vkDyQ9w2Zjgos_I_gW-wdQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { codigo: 'nike02', nome: 'Nike Dunk Low', preco: 899.90, img: 'https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/9b26aa8f-0173-409b-b30a-7ce2d88573a4/custom-nike-dunk-low-by-you.png' },
    { codigo: 'add02', nome: 'Adidas Forum Low', preco: 599.90, img: 'https://tse1.mm.bing.net/th/id/OIP.svj48_N6eYya41_NXFGxtwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { codigo: 'conv01', nome: 'Converse Chuck 70', preco: 449.90, img: 'https://media.sivasdescalzo.com/media/catalog/product/A/0/A00915C_sivasdescalzo-Converse-CHUCK_70-1662719983-1.jpg' }
];


let carrinho = [];




function fazerLogin() {
    const user = 'teste@loja.com'; 
    const pass = '123'; // O senhor me informou que não era necessario banco de dados 

    const usernameInput = document.getElementById('username').value;
    const passwordInput = document.getElementById('password').value;
    const feedback = document.getElementById('login-feedback');

    if (usernameInput === user && passwordInput === pass) {
    
        window.location.href = 'index.html';
    } else {
     
        feedback.textContent = 'Usuário ou senha inválidos!';
    }
}


function listarProdutos(produtosParaListar = produtos) {
    const productList = document.getElementById('products-list');
    productList.innerHTML = ''; 

    if (produtosParaListar.length === 0) {
        productList.innerHTML = '<p>Nenhum produto encontrado com este código.</p>';
        return;
    }

    produtosParaListar.forEach(produto => {
        const productCard = `
            <div class="product-card">
                <img src="${produto.img}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p class="price">R$ ${produto.preco.toFixed(2)}</p>
                <p>Cód: ${produto.codigo}</p>
                <button onclick="adicionarAoCarrinho('${produto.codigo}')">Adicionar ao Carrinho</button>
            </div>
        `;
        productList.innerHTML += productCard;
    });
}


function buscarProduto() {
    const searchInput = document.getElementById('search-input').value.toLowerCase();
    const produtosFiltrados = produtos.filter(p => p.codigo.toLowerCase().includes(searchInput));
    listarProdutos(produtosFiltrados);
}


function adicionarAoCarrinho(codigoProduto) {
    const produtoEncontrado = produtos.find(p => p.codigo === codigoProduto);
    const itemNoCarrinho = carrinho.find(item => item.codigo === codigoProduto);

    if (itemNoCarrinho) {
    
        itemNoCarrinho.quantidade++;
    } else {
     
        carrinho.push({ ...produtoEncontrado, quantidade: 1 });
    }
    
    atualizarCarrinho(); 
}


function removerDoCarrinho(codigoProduto) {
    carrinho = carrinho.filter(item => item.codigo !== codigoProduto);
    atualizarCarrinho();
}



function atualizarCarrinho() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceEl = document.getElementById('total-price');
    let total = 0;

    cartItemsContainer.innerHTML = ''; 

    if (carrinho.length === 0) {
        cartItemsContainer.innerHTML = '<p>Seu carrinho está vazio.</p>';
    } else {
        carrinho.forEach(item => {
            const valorItemTotal = item.preco * item.quantidade;
            total += valorItemTotal;

            const cartItem = `
                <div class="cart-item">
                    <span>${item.nome} (x${item.quantidade})</span>
                    <span>R$ ${valorItemTotal.toFixed(2)}</span>
                    <button onclick="removerDoCarrinho('${item.codigo}')">Remover</button>
                </div>
            `;
            cartItemsContainer.innerHTML += cartItem;
        });
    }

    totalPriceEl.textContent = total.toFixed(2);
}


function finalizarCompra() {
    const orderSummary = document.getElementById('order-summary');
    if (carrinho.length === 0) {
        orderSummary.textContent = 'Seu carrinho está vazio. Adicione produtos antes de finalizar.';
        orderSummary.style.color = 'red';
        return;
    }
    
    const total = document.getElementById('total-price').textContent;
    orderSummary.innerHTML = `<strong>Compra finalizada com sucesso!</strong><br>Total: R$ ${total}.<br>Obrigado por comprar conosco!`;
    orderSummary.style.color = 'green';
    
    carrinho = []; 
    atualizarCarrinho(); 
}



document.addEventListener('DOMContentLoaded', () => {
    

    const loginButton = document.getElementById('login-button');
    if (loginButton) {
        loginButton.addEventListener('click', fazerLogin);
    }
    
   
    const storeContainer = document.getElementById('store-container');
    if (storeContainer) {
   
        storeContainer.style.display = 'block';
        
        
        listarProdutos();

        const searchButton = document.getElementById('search-button');
        searchButton.addEventListener('click', buscarProduto);


        const checkoutButton = document.getElementById('checkout-button');
        checkoutButton.addEventListener('click', finalizarCompra);
    }
    
});