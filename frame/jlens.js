import("/frame/thread.js").then(q=>q.start(document.querySelector('.read.one'))).catch(e=>console.error(e))
