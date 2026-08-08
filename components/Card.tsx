import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { FlexStyle, Pressable, StyleSheet, Text, View } from "react-native";

interface cardProps {
  cardTitle: string|undefined;
  themeColor: string;
  cardTitleColor: string;
  headerTextFontSize: number;
  contentFlexStyle: FlexStyle["flexDirection"];
  children: any;
  closeCard: () => void;
}

export default function Card({
  children,
  cardTitle,
  themeColor,
  cardTitleColor,
  headerTextFontSize,
  contentFlexStyle,
  closeCard,
}: cardProps) {
  const styles = StyleSheet.create({
    cardStyle: {
      alignItems: "stretch",
      borderColor: themeColor,
      borderRadius: 5,
      borderWidth: 2,
      margin: 5,
    },
    headerStyle: {
      flexDirection: "row",
      justifyContent: "space-between",
      height: headerTextFontSize * 1.75,
      backgroundColor: themeColor,
      padding: 7,
    },
    headerTextStyle: {
      fontSize: headerTextFontSize,
      color: cardTitleColor,
    },
    closeButtonStyle: {
      borderColor: "#F54927",
      backgroundColor: "#F54927",
      borderRadius: 25,
      paddingTop: 7,
      paddingBottom: 7,
      paddingLeft: 7,
      paddingRight: 7,
    },
    closeButtonTextStyle: {
      color: "#f3e308ff",
      fontSize: 18,
    },
    bodyStyle: {
      paddingTop: 5,
      paddingLeft: 5,
      paddingRight: 5,
      flexDirection: contentFlexStyle,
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
      <View style={styles.bodyStyle}>
        {children}
        <Text />
      </View>
    </View>
  );
}




                  