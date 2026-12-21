document.addEventListener('DOMContentLoaded', function () {

    const tabs = document.querySelectorAll('.lc-network-tab');
    const panels = document.querySelectorAll('.lc-network-tab-content');

    tabs.forEach(function (tab) {

        tab.addEventListener('click', function () {

            const target = this.getAttribute('data-tab');

            // Remove active class from all tabs and panels.
            tabs.forEach(function (item) {
                item.classList.remove('active');
            });

            panels.forEach(function (panel) {
                panel.classList.remove('active');
            });

            // Activate selected tab and its matching panel.
            this.classList.add('active');

            const targetPanel = document.getElementById(target);

            if (targetPanel) {
                targetPanel.classList.add('active');
            }

        });

    });

});