// scripts.js
document.getElementById('image-upload').addEventListener('change', function(event) {
    const [file] = event.target.files;
    if (file) {
        document.getElementById('uploaded-image').src = URL.createObjectURL(file);
    }
});
