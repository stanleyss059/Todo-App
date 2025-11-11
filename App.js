import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet, TouchableOpacity, StatusBar, Modal,  Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Calendar } from 'react-native-calendars';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';



export default function App() {
  const [title, setTitle]= useState("");
  const [description, setDescription]= useState("");
  const [tasks, setTasks] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [thour, setThour] = useState("");
  const [tminute, setTminute] = useState("");
  

  

  const handleSearch = () => {
    const result = tasks.filter(task => task.title.toLowerCase().includes(searchQuery.toLowerCase()));
    setFilteredTasks(result);
  };



  const addTask = () => {
    if (title.trim() === "" || tminute.trim() === "" || thour.trim() === "" || selectedDate === null) {
      return;
    }

    const newTask = {
      id: tasks.length,
      title: title,
      description: description
    }

    setTasks ([...tasks, newTask]);
    setTitle("");
    setDescription("");
    setModalVisible(false);
  }
  
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={{ height: 100, width: "100%", justifyContent: "center", alignItems: "center"}}>
        <View
          style={{width: "90%", height: 50, borderWidth: 1, borderColor: "white", borderRadius: 30, paddingLeft: 10, color: "white", flexDirection: "row", alignItems: "center", }}>
            <Ionicons name="search" size={24} color="white" />
            
            <TextInput
          value={searchQuery}
          onChangeText={(text) => {
            setSearchQuery(text);
            handleSearch();
          }}
          style={{ borderLeftWidth: 1, borderLeftColor: "white",  padding: 10, color: "white", marginLeft: 10}}
          placeholder="Search Tasks"
          placeholderTextColor={"white"}
        />
          </View>
        
      </View>
      
      

        <FlatList
          data={searchQuery ? filteredTasks : tasks} // 👈 show filtered if searching
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={{ padding: 10, backgroundColor: "#696969", marginVertical: 5, borderRadius: 10, height: 150, width: "100%", flexDirection: "row" }}>
              <View style={{ justifyContent: "center", alignItems: "center", height: "100%", width: "50%" }}>
                <Text style={{ color: "white", fontWeight: "bold", fontSize: 18 }}>{item.title}</Text>
                <Text style={{ color: "white" }}>{item.description}</Text>
              </View>
              <View style={{ justifyContent: "center", alignItems: "center", height: "100%", width: "50%" }}>
                <Text style={{ color: "white", fontSize: 15 }}>{selectedDate}</Text>
                <Text style={{ color: "white", fontSize: 50 }}>{thour} : {tminute}</Text>
              </View>
            </View>
          )}
        />


        <View
          style={{position: "absolute", bottom: 100, right: 10}}>
          <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={{width: 60, height: 60, justifyContent: "center", alignItems: "center", backgroundColor: "#8687E7", borderRadius: 35}}>
            <Text
              style={{color: "white", fontWeight: "bold", fontSize: 30}}>+</Text>
        </TouchableOpacity>
        </View>

        <View
          style={{backgroundColor: "#212121", marginLeft: -30, marginRight: -30, bottom: -30, height: 90, borderTopEndRadius: 10, borderTopStartRadius: 10, flexDirection: "row"}}>
            <TouchableOpacity style={{justifyContent: "center", alignItems: "center", flex: 1}}>
              <Ionicons name="home" size={24} color="white" />
              <Text style={{color: "white"}}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{justifyContent: "center", alignItems: "center", flex: 1}}>
              <Ionicons name="calendar-outline" size={24} color="white" />
              <Text style={{color: "white"}}>Calendar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{justifyContent: "center", alignItems: "center", flex: 1}}>
              <Ionicons name="time-outline" size={24} color="white" />
              <Text style={{color: "white"}}>Focus</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{justifyContent: "center", alignItems: "center", flex: 1}}>
              <Ionicons name="person-outline" size={24} color="white" />
              <Text style={{color: "white"}}>Profile</Text>
            </TouchableOpacity>
        </View>

        <Modal 
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
          >
            <View style={{height:"100%", width: "100%", backgroundColor: "transparent", justifyContent: "center", alignItems: "center"}}>
              <View style={{width: "100%", height: "60%", backgroundColor: "#212121", padding: 20, borderRadius: 20, marginBottom: 20, borderWidth: 1, borderColor: "black", justifyContent: "space-between"}}>
        <View style={{width: '100%', height: "20%", justifyContent: "center", alignItems: "center"}}>
        <Text
          style={{fontWeight: "bold", fontSize: 30, color: "white"}}>
            Add Task
        </Text>
      </View>
      <TextInput
        value={title}
        onChangeText={setTitle} 
        placeholder="Title"
        placeholderTextColor={"white"}
        style={{
          borderWidth: 1,
          borderColor: "white",
          padding: 10,
          marginVertical: 10,
          borderRadius: 10,
          color: "white"
        }}
        />
      <TouchableOpacity
        onPress={() => setModalVisible1(true)}
        style={{
          padding: 10,
          marginVertical: 10,
          borderRadius: 10,
          color: "white",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#8687E7",
        }}>
          <Text style={{color: "white"}}>Time</Text>
          <Text style={{color: "white"}}>{selectedDate}</Text>
          
        </TouchableOpacity>

        <Modal 
          animationType="slide"
          transparent={true}
          visible={modalVisible1}
          onRequestClose={() => setModalVisible1(false)}>
            <View style={{height:"100%", width: "100%", backgroundColor: "transparent", justifyContent: "center", alignItems: "center"}}>
              <Calendar
                onDayPress={(day) => {
                  setSelectedDate(day.dateString);
                  setModalVisible1(false);
                }}
                markedDates={{ [selectedDate]: { selected: true, selectedColor: "#8687E7" } }} 
                theme={{
                  backgroundColor: '#1E1E1E',
                  calendarBackground: '#1E1E1E',
                  dayTextColor: 'white',
                  monthTextColor: 'white',
                  arrowColor: '#8687E7',
                }}
              />
            </View>
          </Modal>



        <View style={{flexDirection: "row", width: "100%", height: 80, justifyContent: "space-evenly", alignItems: "center"}}>
        <TextInput
          value={thour}
          onChangeText={setThour}
          keyboardType="numeric"
          style={{borderWidth: 1, textAlign: "center", borderColor: "white", borderRadius: 10, padding: 10, color: "white", width: 60, height: 70,}}
        />
        <Text style={{color: "white", fontSize: 50,}} >:</Text>
        <TextInput
          value={tminute}
          onChangeText={setTminute}
          keyboardType="numeric"
          style={{borderWidth: 1, textAlign: "center", borderColor: "white", borderRadius: 10, padding: 10, color: "white", width: 60, height: 70, }}
        />
      </View>
      <TouchableOpacity 
        onPress={addTask}
        style={{width: '100%', height: 60, backgroundColor: "#8687E7", borderRadius: 25, justifyContent: "center", alignItems: "center"}}>
          <Text style={{color: "white", fontWeight: "bold"}}>Add Task</Text>
        </TouchableOpacity>
      </View>
            </View>
          </Modal>
        
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: "#161313FF",
  },
   searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2a2a2a",
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 15,
  },
});
{/* <View style={styles.inputCard}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter student's name"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter email address"
            placeholderTextColor="#999"
          />
        </View> */}

        

      