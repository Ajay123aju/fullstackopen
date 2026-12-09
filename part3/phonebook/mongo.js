
const mongoose = require('mongoose')
require('dotenv').config()

const url = process.env.MONGODB_URI

mongoose.set('strictQuery', false)

mongoose.connect(url)
  .then(() => {
    console.log('Connected to MongoDB')

    const personSchema = new mongoose.Schema({
      name: String,
      number: String,
    })

    const Person = mongoose.model('Person', personSchema)

    const person = new Person({
      name: process.argv[2],
      number: process.argv[3],
    })

    if (process.argv.length < 3) {
      return Person.find({}).then(result => {
        console.log('Phonebook:')
        result.forEach(person => {
          console.log(person.name, person.number)
        })
        return mongoose.connection.close()
      })
    }

    return person.save()
      .then(() => {
        console.log(`Added ${person.name} number ${person.number} to phonebook`)
        return mongoose.connection.close()
      })
  })
  .catch(error => {
    console.error('Error connecting to MongoDB:', error.message)
    return mongoose.connection.close()
  })
