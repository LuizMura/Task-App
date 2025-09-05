function Input(props) {
    return (
        <input 
        placeholder={props.placeholder}
        className="border border-slate-300 outline-slate-400 w-full p-2 rounded-md"
        value={props.value}
        onChange={props.onChange}
        />
    );   
}
export default Input;