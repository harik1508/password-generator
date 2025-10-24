import React , {Component}from 'react';

class Message extends Component {
    constructor(){
        super()
        this.state = {
            message : "Welcome visitor "
        }
    } 

    changeMessage(){
        this.setState({
            message : "Thank you for subscribing"
        })
    }
    render(){
        return (
            <div>
            <h1>Hello welcome to mychannel</h1>
            <button onClick = {() => this.changeMessage()}>Subscribe</button>
            </div>
        )
    }
}

export default Message ;