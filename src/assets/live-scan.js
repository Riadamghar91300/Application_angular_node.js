// Ajoutez un écouteur d'événements pour le DOMContentLoaded
document.addEventListener("DOMContentLoaded", function() {
    // Ajoutez les écouteurs d'événements pour ouvrir les modales
    document.getElementById("openManualCodeModal").addEventListener("click", function() {
        const manualCodeModal = document.getElementById('manualCodeModal');
        if (manualCodeModal) {
            const modal = new bootstrap.Modal(manualCodeModal);
            modal.show();
        }
    });

    document.getElementById("openNoCodeModal").addEventListener("click", function() {
        const noCodeModal = document.getElementById('noCodeModal');
        if (noCodeModal) {
            const modal = new bootstrap.Modal(noCodeModal);
            modal.show();
        }
    });

    document.getElementById("openCancelScanModal").addEventListener("click", function() {
        const cancelScanModal = document.getElementById('cancelScanModal');
        if (cancelScanModal) {
            const modal = new bootstrap.Modal(cancelScanModal);
            modal.show();
        }
    });
});
