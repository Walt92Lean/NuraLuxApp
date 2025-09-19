import { StyleSheet, Text, View } from 'react-native'
import {colors} from '../global/colors'

//Wrapper
const FlatCard = ({children}) => {
  return (
    <View style={styles.container}>
      {children}
    </View>
  )
}

export default FlatCard

const styles = StyleSheet.create({
    container:{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        backgroundColor: colors.mediumGray,
        padding: 30,
        margin: 8,
        elevation: 10
    }
})