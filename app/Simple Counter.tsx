import { Text, View, Button } from "react-native";
import React from "react";
import { useState } from "react";

export default function Index(){
  const [count, setCount] = useState(0);

  function Plus(){
    setCount(count + 1);
  }

  function Minus(){
    if (count > 0){
    setCount(count - 1);
    
    }
  }

  function Reset(){
    setCount(0);
  }

  return (
    <View style={{ flex: 1, padding:20 }}>
      <View style={{ flex:1, justifyContent:"flex-start", alignItems:"center", paddingTop: 40 }}>
        <Text style={{ fontSize: 80, fontWeight:"bold", textAlign:"center", minWidth:100 }}>{count}</Text>
      </View>

      <View style={{alignItems:"center"}}>
        <View style={{ flexDirection: "row", gap:20, marginBottom: 20 }}>
          <Button title="Plus" onPress={Plus} />
          <Button title="Minus" onPress={Minus} />
      </View>
      

      
      <View style={{ height:50, alignItems:"center" }}>
        {count > 0 && <Button title="Reset" onPress={Reset} color="red" />}
        </View>
         
    </View>
  </View>

  );
}
  