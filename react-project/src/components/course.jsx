import { useState } from 'react'
import './App.css'

let nextId = 5
function Course() {

    const [newDevice, setNewDevice] = useState('')
    const [devices, setDevices] = useState([
        {id: 1, name: "iphone"},
        {id: 2, name: "ipod"},
        {id: 3, name: "ipad"},
        {id: 4, name: "pc"},
    ])

    function handleAddDevice() {
        setDevices([...devices, {id: nextId, name: newDevice}]);
        nextId = nextId + 1;
    }

    function handleDeleteDevice(id) {
        const newDevices = devices.filter(device => device.id !== id);
        setDevices(newDevices);
    }

    function handleUpdateDevice(id) {
        const newDevices = devices.map((device) => {
            if (device.id === id) {
                let newDevice = {...device, name: device.name + "0" };
                return newDevice;
            } else {
                return device;
            }
        })
        setDevices(newDevices);
        console.log(newDevices);
    }

    return (
        <>
            <ul>
                { devices.map((device) => {
                    return <li key={device.id}>
                        {device.name}
                        <button onClick={() => {
                            handleUpdateDevice(device.id)
                        }}>Update</button>
                        <button onClick={() => {
                            handleDeleteDevice(device.id)
                        }}>Delete</button>
                    </li>
                })
                }
            </ul>
            <div>
                <input type="text"
                       value={newDevice}
                       onChange={(event) => {
                           setNewDevice(event.target.value);
                       }}/>

                <button onClick={handleAddDevice}>add</button>
            </div>
        </>
    )
}

export default Course
