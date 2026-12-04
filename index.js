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
      console.log(name)
      resolve(name)
    }, wait)
  })
}

queue("John", 1500)
  .then(queue("Ed", 2000))
  .then(queue("Jane", 500))
  .catch(err => {
    console.log(err)
  })
