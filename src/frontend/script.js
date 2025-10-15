document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Ace Editor
    const editor = ace.edit("editor");
    editor.setTheme("ace/theme/monokai"); // Or any other theme you like
    editor.session.setMode("ace/mode/javascript"); // Default mode, can be changed based on file type
    editor.setOptions({});
    editor.setReadOnly(false); // Enable editing

    const fileListElement = document.getElementById('file-list');
    const sidebarElement = document.querySelector('.sidebar');
    const toggleSidebarBtn = document.getElementById('toggle-sidebar');

    // 2. Initialize Xterm.js Terminal
    const terminal = new Terminal({
        cursorBlink: true,
        theme: {
            background: '#272822', // Ensure dark background
            foreground: '#ffffff' // Ensure light text
        }
    });
    const fitAddon = new FitAddon.FitAddon();
    terminal.loadAddon(fitAddon);

    terminal.open(document.getElementById('terminal-container'));
    fitAddon.fit(); // Make terminal fit its container

    terminal.write('Hello from Xterm.js!\r\n');
    terminal.write('$ ');

    let line = '';
    terminal.onData(e => {
        // Simulate a simple command line
        switch (e) {
            case '\r': // Enter key
                terminal.writeln('');
                if (line.length > 0) {
                    terminal.writeln(`You typed: ${line}`);
                }
                terminal.write('$ ');
                line = '';
                break;
            case '\x7F': // Backspace (DEL)
                // Do not delete the prompt
                if (line.length > 0) {
                    terminal.write('\b \b');
                    line = line.slice(0, -1);
                }
                break;
            default: // Other characters
                terminal.write(e);
                line += e;
        }
    });

    // 3. Dummy file data (in a real application, you'd fetch this from a server)
    const files = [
        { name: 'index.html', content: `<!DOCTYPE html>\n<html>\n<head>\n    <title>My App</title>\n</head>\n<body>\n    <h1>Hello World</h1>\n</body>\n</html>`, mode: 'html' },
        { name: 'style.css', content: `body {\n    font-family: sans-serif;\n    color: #333;\n}`, mode: 'css' },
        { name: 'script.js', content: `console.log('Hello from JavaScript!');\n\nalert('Welcome!');`, mode: 'javascript' },
        { name: 'README.md', content: `# My Project\n\nThis is a sample project for demonstration.`, mode: 'markdown' },
        { name: 'config.json', content: `{\n    "name": "File Viewer",\n    "version": "1.0.0"\n}`, mode: 'json' },
        { name: 'index.php', content: `<?php\n\nphpinfo();\n`, mode: 'php' }
    ];

    // Function to load file content into the editor
    function loadFileContent(file) {
        editor.setValue(file.content, -1); // -1 moves cursor to the beginning
        editor.session.setMode(`ace/mode/${file.mode}`);
        editor.setReadOnly(true); // You might want to make it editable
    }

    // Populate the file list and add click handlers
    files.forEach(file => {
        const listItem = document.createElement('li');
        listItem.textContent = file.name;
        listItem.dataset.filename = file.name; // Store filename for easy lookup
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

    // New: Toggle sidebar functionality
    toggleSidebarBtn.addEventListener('click', () => {
        sidebarElement.classList.toggle('collapsed');
        // The Ace editor might need to be resized after its container changes size
        // This is important to prevent rendering glitches
        setTimeout(() => {
            editor.resize();
        }, 300); // Match this timeout with CSS transition duration
    });
});
