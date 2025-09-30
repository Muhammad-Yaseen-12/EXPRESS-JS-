import express from 'express'
const app = express()
const port = 3000
app.use(express.json())
let users = []
app.get('/', (req, res) => {
    res.send('Hello World!')
})
app.get('/user', (req, res) => {
    res.send(users)
    // console.log(users);
    
})
app.post('/user', (req, res) => {
    let userWithId = req.body.map((value) => {
        value.id = Math.round(Math.random() * 999999)
        return value;
    })
    users.push(...userWithId);
    res.send('USER ADD!');
})
app.delete('/user/:id', (req, res) => {
    console.log(req.params);
    let { id } = req.params;
    console.log(id);
    users = users.filter((value) => {
        return value.id != id;
    })
    res.send('USER DELETE!');
})
app.patch('/user/:id', (req, res) => {
    let { id } = req.params;
    let editData = req.body
    let updateData = users.find((data) => {
        return data.id == id
    })
    if (updateData) {

        Object.assign(updateData, editData)
        res.send('USER EDIT!');
    }
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
