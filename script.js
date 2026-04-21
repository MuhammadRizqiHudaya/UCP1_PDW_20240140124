document.getElementById('orderForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const nama = document.getElementById('nama').value;
    const telepon = document.getElementById('telepon').value;
    const alamat = document.getElementById('alamat').value;
    const jenis = document.querySelector('input[name="jenis"]:checked').value;
    const menu = document.getElementById('menu').value;
    const jumlah = document.getElementById('jumlah').value;
    const tanggal = document.getElementById('tanggal').value;

    const pesan = `Pesanan berhasil dikirim!\n\nNama: ${nama}\nTelepon: ${telepon}\nAlamat: ${alamat}\nJenis: ${jenis}\nMenu: ${menu}\nJumlah: ${jumlah}\nTanggal: ${tanggal}`;

    alert(pesan);

    document.getElementById('orderForm').reset();
});