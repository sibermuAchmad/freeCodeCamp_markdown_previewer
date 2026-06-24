const defaultMarkdown = `# Selamat Datang di Markdown Previewer

## Ini adalah sub-judul

Coba ubah teks di sebelah kiri, hasilnya langsung berubah di sebelah kanan.

Kamu bisa menulis teks **tebal**, teks *miring*, atau bahkan ***tebal dan miring***.

Berikut adalah daftar tak berurut:
* Cepat dipelajari
* Ringan dan portabel
* Didukung hampir di semua tempat

Dan ini daftar berurut:
1. Tulis markdown
2. Lihat hasilnya
3. Selesai!

> "Markdown adalah cara termudah untuk menulis yang terlihat rapi tanpa repot mengatur format."

Inline code seperti \`const x = 10;\` bisa ditulis dengan tanda kutip terbalik.

Atau blok kode:
\`\`\`
function sapa(nama) {
  return "Halo, " + nama + "!";
}
\`\`\`

Jangan lupa, kamu juga bisa membuat [tautan ke freeCodeCamp](https://www.freecodecamp.org).

Dan menyisipkan gambar:

![logo react](https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg)

---

Selamat mencoba! ✨
`;

const editor = document.getElementById('editor');
const preview = document.getElementById('preview');

function render(){
  preview.innerHTML = marked.parse(editor.value);
}

editor.value = defaultMarkdown;
render();
editor.addEventListener('input', render);
editor.addEventListener('keyup', render);

// mobile tab switching
const tabEditor = document.getElementById('tab-editor');
const tabPreview = document.getElementById('tab-preview');
const paneEditor = document.getElementById('pane-editor');
const panePreview = document.getElementById('pane-preview');

tabEditor.addEventListener('click', () => {
  tabEditor.classList.add('active');
  tabPreview.classList.remove('active');
  paneEditor.classList.add('show');
  panePreview.classList.remove('show');
});

tabPreview.addEventListener('click', () => {
  tabPreview.classList.add('active');
  tabEditor.classList.remove('active');
  panePreview.classList.add('show');
  paneEditor.classList.remove('show');
});