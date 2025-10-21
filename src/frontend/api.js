API = {
    listFiles : async (callback) => {
        return fetch('/list').then( response => {
            if (!response.ok) {
                alert (response.status);
            }
            return response.json();
        }).then( data => {
            callback(data);
            return data;
        }).catch(err => {
            console.error(err);
        })
    },
    readFile: async (file) => {
        return fetch(`/read/${file}`).then( response => {
            if (!response.ok) {
                alert (response.status);
            }
            return response.json();
        }).then( data => {
            return data.content;
        })
    },
    createFile: (name) => {

    },
    saveFile: (name, contents) => {

    },
    deleteFile: (name) => {

    }
}