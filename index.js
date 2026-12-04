const queue = (name, wait) => {
  return new Promise((resolve, reject) => {
    if (!name || typeof name !== "string") {
      reject("Name is'nt valid!")
      return
    } else if (typeof wait !== "number" || wait < 0) {
      reject("Only valid waiting time!")
      return
    }

    setTimeout(() => {
      resolve(name)
    }, wait)
  })
}

const startQueue = async () => {
  try {
    console.time("John")
    const john = await queue("John", 1500)
    console.timeEnd("John")
    console.log(john)

    console.time("Ed")
    const ed = await queue("Ed", 2000)
    console.timeEnd("Ed")
    console.log(ed)

    console.time("Jane")
    const jane = await queue("Jane", 500)
    console.timeEnd("Jane")
    console.log(jane)

  } catch (err) {
    console.log(err)
  }
}

startQueue()
