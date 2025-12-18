export default function TabButton(props){
    function handleClick()
{
    console.log(props.children + " button clicked");
}    return (
        <li>
            <button className={props.isSelected ? "active" : ""} onClick={props.onClickIt}>{props.children}</button>
        </li>
    )
}
