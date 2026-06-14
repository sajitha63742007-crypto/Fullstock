import Child from "./child"

const Parent = () => {
  return (
    <div>
        <Child name="Saji"
        age={19}
        isActive={true}
        mark={[99,98,97,96,95]}
        address={{
          pincode:641302,
          email:"sajitha6374@gmail.com",
          mobile:9876543210
        }}/>
        <Child name="Suresh"
        age={20}
        isActive={true}
         mark={[99,98,97,96,95]}
        address={{
          pincode:641302,
          email:"sajitha6374@gmail.com",
          mobile:9876543210
        }}/>
    </div>
  )
}
export default Parent