const cl = console.log;

function snackbar(msg,icon) {
    swal.fire({
        title : msg,
        icon : icon,
        timer : 3000,
    })
    
}

function fetchProdId(){
    return new Promise((resolve , reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5 
                if(success){
                    let res = 'Product ID fetch Successfully...!'
                        resolve(res)
        }else{
            let err = 'Something went wrong while fetching ID...!'
                reject(err)
        }
        }, 900);
    })
}

function fetchProdById(){
    return new Promise((resolve , reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5
                if(success){
                    let res = 'Product Data fetched successfully...!'
                     resolve(res)
             
        }else{
            let err = 'Something went wrong while fetching product data...!'
                reject(err)
        }
    }, 800);
    })
}

function fetchReviews(){
    return new Promise((resolve , reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5
                if(success){
                    let res = 'Product Review fetched successfully...!'
                        resolve(res)
                }else{
                    let err = 'Something went wrong while fetching product data...!'
                        reject(err)
        }
        
        }, 800);
    })
}

fetchProdId()
.then(res => {
    snackbar(res , 'success')
    cl(res)
        return fetchProdById()
    })
        .then(res => {
            snackbar(res , 'success')
            cl(res)
            return fetchReviews()
        })
            .then(res => {
                snackbar(res , 'success')
                cl(res)
            })

    .catch(err => {
        
        snackbar(err , 'error')
        cl(err)
    })

