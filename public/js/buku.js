(() => {
    const popup = document.querySelector('#popupBuku');
    const form = document.querySelector('#formBuku');
    const fields = form.querySelector('fieldset');
    const submit = form.querySelector('#simpan');
    const cancel = form.querySelector('#batal');
    const error = form.querySelector('#masalah');
    const confirm = form.querySelector('#pesanHapus');
    const toast = document.querySelector('#notifikasi');
    let method, url;

    function buka(aksi, buku = {}) {
        method = aksi;
        url = aksi === 'POST' ? '/buku' : '/buku/' + buku.id;
        form.reset();
        error.textContent = '';
        const hapus = aksi === 'DELETE';
        fields.disabled = fields.hidden = hapus;
        confirm.hidden = !hapus;
        confirm.textContent = hapus ? 'Hapus buku “' + buku.judul + '” dari koleksi? Data yang dihapus tidak dapat dikembalikan.' : '';
        form.querySelector('h2').textContent = {POST:'Tambah Buku', PUT:'Edit Buku', DELETE:'Hapus Buku'}[aksi];
        submit.textContent = hapus ? 'Hapus' : 'Simpan';
        for (const input of form.querySelectorAll('input')) input.value = buku[input.name] ?? '';
        popup.showModal();
        (hapus ? cancel : form.elements.judul).focus();
    }

    document.querySelector('.btn-add').onclick = () => buka('POST');
    document.querySelector('tbody').onclick = e => {
        const button = e.target.closest('.btn-edit, .btn-delete');
        if (!button) return;
        buka(button.matches('.btn-edit') ? 'PUT' : 'DELETE', JSON.parse(button.closest('tr').dataset.buku));
    };
    cancel.onclick = () => popup.close();
    popup.oncancel = e => { if (submit.disabled) e.preventDefault(); };
    form.onsubmit = async e => {
        e.preventDefault();
        if (submit.disabled) return;
        const data = Object.fromEntries(new FormData(form));
        if (method !== 'DELETE' && Object.values(data).some(v => !v.trim())) {
            error.textContent = 'Lengkapi semua kolom tanpa isian kosong.';
            return;
        }
        submit.disabled = cancel.disabled = true;
        error.textContent = '';
        try {
            const res = await fetch(url, {
                method, headers: {'Content-Type':'application/json'},
                body: method === 'DELETE' ? undefined : JSON.stringify(data)
            });
            const result = await res.json();
            if (!res.ok) throw new Error(result.message || 'Data gagal disimpan.');
            try { sessionStorage.setItem('bookspace-notice', result.message); } catch {}
            location.reload();
        } catch (err) {
            error.textContent = err.message || 'Periksa koneksi lalu coba lagi.';
            submit.disabled = cancel.disabled = false;
        }
    };

    if (!document.querySelector('.book-row')) {
        const empty = document.querySelector('#emptyState');
        empty.hidden = false;
        empty.cells[0].textContent = 'Koleksi masih kosong. Tambahkan buku pertama.';
    }
    try {
        const msg = sessionStorage.getItem('bookspace-notice');
        if (msg) {
            sessionStorage.removeItem('bookspace-notice');
            toast.textContent = msg;
            toast.hidden = false;
            setTimeout(() => { toast.hidden = true; }, 5000);
        }
    } catch {}
})();
