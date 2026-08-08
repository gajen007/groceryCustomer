import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

interface cardProps {
  cardTitle: string;
  themeColor: string;
  cardTitleColor: string;
  headerTextFontSize: number;
  marginTop: number;
  children: any;
  closeCard: () => void;
}

export default function ScrollableCard({
  children,
  cardTitle,
  themeColor,
  cardTitleColor,
  headerTextFontSize,
  marginTop,
  closeCard,
}: cardProps) {
  
  const styles = StyleSheet.create({
    cardStyle: {
      alignItems: "stretch",
      borderColor: themeColor,
      borderRadius: 5,
      borderWidth: 2,
      marginTop: marginTop,
      marginLeft: 5,
      marginRight: 5,
    },
    headerStyle: {
      flexDirection: "row",
      justifyContent: "space-between",
      height: headerTextFontSize * 1.75,
      backgroundColor: themeColor,
      padding: 2,
    },
    headerTextStyle: {
      fontSize: headerTextFontSize,
      color: cardTitleColor,
    },
    closeButtonStyle: {
      borderColor: "#F54927",
      backgroundColor: "#F54927",
      borderRadius: 25,
      paddingTop: 5,
      paddingBottom: 5,
      paddingLeft: 5,
      paddingRight: 5,
    },
    closeButtonTextStyle: {
      color: "#ffffff",
      fontSize: 18,
    },
    bodyStyle: {
      flexDirection: "column",
    },
  });

  const close = () => {
    closeCard();
  };

  return (
    <View style={styles.cardStyle}>
      <View style={styles.headerStyle}>
        <Text style={styles.headerTextStyle}>{cardTitle}</Text>
        <Pressable onPress={close} style={styles.closeButtonStyle}>
          <FontAwesomeIcon
                    icon={faClose as IconProp}
                    size={20}
                    color="#f3e308ff"
                  />
        </Pressable>
      </View>
      <View style={{ height: 'auto' }}>
        <ScrollView style={styles.bodyStyle}>{children}</ScrollView>
      </View>
    </View>
  );
}


          
