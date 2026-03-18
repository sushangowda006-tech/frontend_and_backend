function ListDisplay(){
    const users=["A","B","C"];
    return (
        <>
            {users.map((user) => {
                return <div>{user}</div>;
            })}
        </>
    );
}
export default ListDisplay;