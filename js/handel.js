document.getElementById('btn-update')
    .addEventListener('click', function () {
        document.getElementById('page-title').innerText = 'You want to login.Please give your name'
    }
)
document.getElementById('update-name')
    .addEventListener('click', function () {
        const nameInput = document.getElementById('input-name').value;
        document.getElementById('user-name').innerText = nameInput;
        if (nameInput){
            document.getElementById('user').innerText = nameInput+'  logged successfully'
        }
    }
)