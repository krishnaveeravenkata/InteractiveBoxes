const boxes = document.querySelectorAll('.box');

boxes.forEach(box => {
    box.addEventListener('click', () => {
        // Collapse other boxes
        boxes.forEach(b => {
            if(b !== box) {
                b.classList.remove('expanded');
                const options = b.querySelector('.options');
                if(options) options.remove();
            }
        });

        // Toggle current box
        box.classList.toggle('expanded');

        // Add options if expanded
        if(box.classList.contains('expanded') && !box.querySelector('.options')) {
            const optionsDiv = document.createElement('div');
            optionsDiv.classList.add('options');

            const colors = ['Red', 'Green', 'Blue'];
            colors.forEach(color => {
                const btn = document.createElement('button');
                btn.innerText = color;
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    box.style.backgroundColor = color.toLowerCase();
                });
                optionsDiv.appendChild(btn);
            });

            const sizes = ['Small', 'Medium', 'Large'];
            sizes.forEach(size => {
                const btn = document.createElement('button');
                btn.innerText = size;
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if(size === 'Small') box.style.width = box.style.height = '150px';
                    if(size === 'Medium') box.style.width = box.style.height = '200px';
                    if(size === 'Large') box.style.width = box.style.height = '300px';
                });
                optionsDiv.appendChild(btn);
            });

            box.appendChild(optionsDiv);
        } else {
            const options = box.querySelector('.options');
            if(options) options.remove();
        }
    });
});
