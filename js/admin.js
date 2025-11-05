const addProductBtn = document.getElementById('addProductBtn');
const popup = document.getElementById('productPopup');
const cancelBtn = document.getElementById('cancelBtn');
const form = document.getElementById('productForm');
const preview = document.getElementById('previewImage');
const productTableBody = document.getElementById('productTableBody');
const imageInput = document.getElementById('productImage');

let db;
let editIndex = null;
let uploadedImages = [];

// ======================
// 🔹 Inisialisasi IndexedDB
// ======================
const request = indexedDB.open('FurnitureApikDB', 1);

request.onerror = e => console.error('❌ IndexedDB error:', e);
request.onsuccess = e => {
  db = e.target.result;
  renderProducts();
};
request.onupgradeneeded = e => {
  db = e.target.result;
  const store = db.createObjectStore('products', { keyPath: 'id', autoIncrement: true });
  store.createIndex('name', 'name', { unique: false });
};

// ======================
// 🔹 Tambah / Edit Produk
// ======================
form.addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('productName').value;
  const price = parseInt(document.getElementById('productPrice').value);
  const desc = document.getElementById('productDesc').value;
  const product = { name, price, desc, images: uploadedImages };

  const tx = db.transaction('products', 'readwrite');
  const store = tx.objectStore('products');

  if (editIndex !== null) {
    product.id = editIndex;
    store.put(product);
  } else {
    store.add(product);
  }

  tx.oncomplete = () => {
    renderProducts();
    popup.style.display = 'none';
  };
});

// ======================
// 🔹 Ambil & Tampilkan Produk
// ======================
function renderProducts() {
  const tx = db.transaction('products', 'readonly');
  const store = tx.objectStore('products');
  const request = store.getAll();

  request.onsuccess = () => {
    const products = request.result;
    productTableBody.innerHTML = '';

    products.forEach(p => {
      const thumb = p.images && p.images.length > 0 ? p.images[0] : '';
      const row = `
        <tr>
          <td><img src="${thumb}" alt="" class="thumb"></td>
          <td><a href="product.html?id=${p.id}" target="_blank">${p.name}</a></td>
          <td>Rp${p.price.toLocaleString('id-ID')}</td>
          <td>${p.desc}</td>
          <td class="actions-btn">
            <button class="edit-btn" onclick="editProduct(${p.id})">Edit</button>
            <button class="delete-btn" onclick="deleteProduct(${p.id})">Hapus</button>
          </td>
        </tr>
      `;
      productTableBody.innerHTML += row;
    });
  };
}

// ======================
// 🔹 Edit Produk
// ======================
function editProduct(id) {
  const tx = db.transaction('products', 'readonly');
  const store = tx.objectStore('products');
  const req = store.get(id);

  req.onsuccess = () => {
    const p = req.result;
    editIndex = id;
    document.getElementById('popupTitle').textContent = 'Edit Produk';
    document.getElementById('productName').value = p.name;
    document.getElementById('productPrice').value = p.price;
    document.getElementById('productDesc').value = p.desc;
    preview.src = (p.images && p.images.length > 0) ? p.images[0] : '';
    uploadedImages = p.images || [];
    popup.style.display = 'flex';
  };
}

// ======================
// 🔹 Hapus Produk
// ======================
function deleteProduct(id) {
  if (!confirm('Yakin ingin menghapus produk ini?')) return;

  const tx = db.transaction('products', 'readwrite');
  const store = tx.objectStore('products');
  store.delete(id);

  tx.oncomplete = renderProducts;
}

// ======================
// 🔹 Popup Tambah Produk
// ======================
addProductBtn.addEventListener('click', () => {
  editIndex = null;
  form.reset();
  preview.src = '';
  uploadedImages = [];
  document.getElementById('popupTitle').textContent = 'Tambah Produk';
  popup.style.display = 'flex';
});

cancelBtn.addEventListener('click', () => popup.style.display = 'none');

// ======================
// 🔹 Preview Foto (maks 4)
// ======================
imageInput.addEventListener('change', e => {
  const files = Array.from(e.target.files).slice(0, 4); // maksimal 4
  uploadedImages = [];

  if (files.length > 0) {
    const previews = [];

    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => {
        uploadedImages.push(ev.target.result);

        // buat preview kecil
        const img = document.createElement('img');
        img.src = ev.target.result;
        img.className = 'preview-small';
        previews.push(img);

        // update tampilan preview utama
        preview.src = uploadedImages[0];
        const previewContainer = preview.parentElement;
        previewContainer.querySelectorAll('.preview-small').forEach(el => el.remove());
        previews.forEach(p => previewContainer.appendChild(p));
      };
      reader.readAsDataURL(file);
    });
  }
});
