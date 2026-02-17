document.getElementById('btn-comment').addEventListener('click',function(){
    const commentBox = document.getElementById('text-area');
    const comment = commentBox.value;
    const newComment = document.createElement('p');
    newComment.classList.add('comment')
    newComment.innerText = comment;

    const commentContainer = document.getElementById('comment-continer');
    commentContainer.appendChild(newComment);
    commentBox.value = '';
})