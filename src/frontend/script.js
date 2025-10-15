document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Ace Editor
    const editor = ace.edit("editor");
    editor.setTheme("ace/theme/monokai"); // Or any other theme you like
    editor.setOptions({});

    const fileListElement = document.getElementById('file-list');
    const sidebarElement = document.querySelector('.sidebar');
    const toggleSidebarBtn = document.getElementById('toggle-sidebar');

    // 2. Dummy file data (in a real application, you'd fetch this from a server)
    API.listFiles(files => {
        // Populate the file list and add click handlers
        files.forEach(file => {
            const listItem = document.createElement('li');
            listItem.textContent = file;
            listItem.dataset.filename = file; // Store filename for easy lookup
            fileListElement.appendChild(listItem);

            listItem.addEventListener('click', () => {
                // Remove 'active' class from all list items
                document.querySelectorAll('#file-list li').forEach(item => {
                    item.classList.remove('active');
                });

                // Add 'active' class to the clicked item
                listItem.classList.add('active');

                // Load the content of the clicked file
                loadFileContent(file);
            });
        });

        // Load the first file by default
        if (files.length > 0) {
            fileListElement.querySelector('li').classList.add('active');
            loadFileContent(files[0]);
        }
    });

    function getFileExtension(filename) {
        const parts = filename.toLowerCase().split('.');
        if (parts.length > 1) { // Ensure there's actually an extension
            return parts.pop();
        }
        return ''; // Return empty string if no extension found
    }

    function getFileMode(file) {
        switch (getFileExtension(file)) {
            case 'php':
            case 'phps':
                return 'php';

            case 'md':
                return 'markdown';

            case 'py':
                return 'python';

            case 'js':
                return 'javascript';

            case 'json':
                return 'json';

            default:
                return 'text';
        }
    }

    // Function to load file content into the editor
    async function loadFileContent(file) {
        const contents = await API.readFile(file)
        editor.setValue(contents, -1); // -1 moves cursor to the beginning
        editor.session.setMode(`ace/mode/${getFileMode(file)}`);
    }

    // New: Toggle sidebar functionality
    toggleSidebarBtn.addEventListener('click', () => {
        sidebarElement.classList.toggle('collapsed');
        // The Ace editor might need to be resized after its container changes size
        // This is important to prevent rendering glitches
        setTimeout(() => {
            editor.resize();
        }, 200); // Match this timeout with CSS transition duration
    });

    document.addEventListener('keydown', function(event) {
        // Check for a specific key combination, e.g., Ctrl + S
        if (event.metaKey && event.key === 's') {
            event.preventDefault(); // Prevent default browser action (e.g., saving the page)
            console.log('Ctrl + S pressed!');
            // Perform your desired action here
        }

        // // Check for another combination, e.g., Shift + Alt + D
        // if (event.shiftKey && event.altKey && event.key === 'd') {
        //     event.preventDefault();
        //     console.log('Shift + Alt + D pressed!');
        //     // Perform your desired action here
        // }

        // You can also check for individual keys or other modifier keys:
        // event.metaKey (for Command key on Mac, Windows key on Windows)
        // event.altKey (for Alt key)
        // event.shiftKey (for Shift key)
        // event.key (for the character of the pressed key)
        // event.code (for the physical key code)
    });
});
