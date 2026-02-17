document.getElementById('btn-mouse')
    .addEventListener('mouseenter', function () {
        console.log('mouse Entered')
    }
    )
document.getElementById('btn-mouse')
    .addEventListener('mousemove', function () {
        console.log('mouse moving')
    }
    )
document.getElementById('btn-mouse')
    .addEventListener('mouseout', function () {
        console.log('mouse out')
    }
    )
document.getElementById('name')
    .addEventListener('focus', function () {
        console.log("user about writing name")
    })
// document.getElementById('name')
//     .addEventListener('keydown',function(e){
//         console.log('typing',e.target.value)
//     })
document.getElementById('name')
    .addEventListener('keyup',function(e){
        console.log('typing',e.target.value)
    })
document.getElementById('name')
    .addEventListener('blur', function () {
        console.log("user done  with name")
    })
document.getElementById('email')
    .addEventListener('focus', function () {
        console.log("user about writing email")
    })
document.getElementById('email')
    .addEventListener('blur', function () {
        console.log("user done  with email")
    })