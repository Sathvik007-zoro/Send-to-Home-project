import React from "react";


class User extends React.Component{

    constructor(props){
        super(props);

        this.state={
            count:0
        }

        console.log("constructor called")

    }

    componentDidMount(){
        console.log("component mounted")

    }

    render(){
 
        console.log("rendered")

        const count= this.state

        return(<div className="user-card">
            <h1>Count:{this.state.count}</h1>
            <button onClick={()=>{
                this.setState({
                    count:this.state.count+1
                })
            }}>
                Update count
            </button>

            <h1>{this.props.info.name}</h1>
            <h2>{this.props.info.role}</h2>
            <h2>{this.props.info.loc}</h2>
            <h2>{this.props.info.contact}</h2>
        </div>)
    }
}

export default User;