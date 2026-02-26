const list = document.getElementById('products-list');
const empty = document.getElementById('empty');

async function loadProducts() {
    list.innerHTML = '';

    try {
    const response = await fetch('http://localhost:3000/get')
    .then(reponse => reponse.json())

    if (!Array.isArray(response) || response.length === 0) {
        empty.textContent = 'Nenhum produto encontrado.';
        return;
    }

    empty.style.display = 'none';

    response.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';

        const title = document.createElement('h2');
        title.textContent = p.name || '—';

        const meta = document.createElement('div');
        meta.className = 'meta';
        meta.innerHTML = `
        <span class="price">R$ ${Number(p.price).toFixed(2)}</span>
        <span class="qty">Qtd: ${p.quantity ?? 0}</span>
        <span class="cat">${p.category || '—'}</span>
        `;

        const desc = document.createElement('p');
        desc.className = 'desc';
        desc.textContent = p.description || '';

        card.appendChild(title);
        card.appendChild(meta);
        if (p.description) card.appendChild(desc);

        list.appendChild(card);
    });

    } catch (err) {
    empty.textContent = 'Erro ao carregar produtos.';
    console.error(err);
    }
}

window.addEventListener('DOMContentLoaded', loadProducts);