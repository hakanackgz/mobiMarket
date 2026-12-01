import React from 'react'
import { SafeAreaView, Text, StyleSheet, View } from 'react-native'
import { RouteType } from '../routes/RouteType'
import { Notification, SearchNormal1 } from 'iconsax-react-nativejs'

type Props = RouteType<'headerRight'>

const HeaderRight: React.FC<Props> = ({ navigation, route }) => {
    return (
        <View style={styles.container}>
            <SearchNormal1 size={28} style={styles.icon}/>
            <Notification size={30} style={styles.icon}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"space-around",

    },
    icon:{
        marginHorizontal:5
    }
})

export default HeaderRight
