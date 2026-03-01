    let calcularTotal = 0;
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').textContent = 'R$0.00';
    
    function adicionar(){
        let nomeProduto = document.getElementById('produto');
        let separar = nomeProduto.value.split(' - ');
        let nome = separar[0];
        let valor = separar[1];
        let numero = valor.split('$');
        let precoLimpo = numero[1];
        let quantidadeProduto = document.getElementById('quantidade').value;
        let subtotal = parseFloat(precoLimpo) * parseInt(quantidadeProduto);
        carrinho.innerHTML += `
        <section class="carrinho__produtos__produto">
        <span class="texto-azul">${quantidadeProduto}x</span> ${nome} <span class="texto-azul">R$${subtotal}</span>
        </section>`;
        document.getElementById('quantidade').value = '';
        calcularTotal = calcularTotal + subtotal;
        let valorTotal = document.getElementById('valor-total');
        valorTotal.textContent = `R$${calcularTotal}`;

    }


function limpar(){
        document.getElementById('lista-produtos').innerHTML = '';
        document.getElementById('valor-total').textContent = 'R$0.00';
        calcularTotal = 0;
    }    