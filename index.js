const queue = (name, wait) => {
  return new Promise((resolve, reject) => {
    if (!name || typeof name !== "string") {
      reject("Name is'nt valid!")
      return
    } else if (typeof name !== "number" && wait < 0) {
      reject("Only valid waiting time!")
      return
    }

    setTimeout(() => {
      resolve(name)
    }, wait)
  })
}

queue("John", 1500)
  .then((result) => {
    console.log(result)
    queue("Ed", 2000)
      .then((result1) => {
        console.log(result1)
        queue("Jane", 500)
          .then((resul2) => console.log(resul2))
          .catch(err => {
            console.log(err)
          })
      })
      .catch(err => {
        console.log(err)
      })
  })
  .catch(err => {
    console.log(err)
  })
