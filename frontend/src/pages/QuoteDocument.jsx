import React from "react";
import {
    Document,
    Page,
    Text,
    View,
    StyleSheet,
    Font,
    Image
} from "@react-pdf/renderer";

// Font.register({
//   family: "Roboto",
//   src: "https://fonts.googleapis.com/css2?family=Roboto&display=swap",
// });

const styles = StyleSheet.create({
    page: {
        fontSize: 11,
        padding: 20,
        fontFamily: "Helvetica",
    },
    logoContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 10,
    },

    logo: {
        height: 48,
        marginBottom: 10,
    },
    horizontalLine: {
        height: 1,               // Thickness of the line
        backgroundColor: '#000', // Color of the line
        marginVertical: 10      // Optional spacing above and below
    },
    header: {
        fontSize: 18,
        marginBottom: 10,
        fontWeight: "bold",
        textAlign: "center",
    },
    section: {
        marginBottom: 10,
    },
    clientInfo: {
        marginBottom: 10,
    },
    table: {
        display: "table",
        width: "auto",
        borderStyle: "solid",
        borderWidth: 1,
        borderRightWidth: 0,
        borderBottomWidth: 0,
    },
    tableRow: {
        margin: "auto",
        flexDirection: "row",
    },
    tableColHeader: {
        width: "25%",
        borderStyle: "solid",
        borderWidth: 1,
        borderLeftWidth: 0,
        borderTopWidth: 0,
        backgroundColor: "#eeeeee",
        padding: 5,
        fontWeight: "bold",
    },
    tableCol: {
        width: "25%",
        borderStyle: "solid",
        borderWidth: 1,
        borderLeftWidth: 0,
        borderTopWidth: 0,
        padding: 5,
    },
    totalRow: {
        flexDirection: "row",
        marginTop: 10,
        justifyContent: "flex-end",
    },
    totalLabel: {
        fontWeight: "bold",
        marginRight: 10,
    },
    totalValue: {
        fontWeight: "bold",
    },
    footer: {
        marginTop: 20,
        textAlign: "center",
        fontSize: 10,
        color: "gray",
    },
});

const QuoteDocument = ({ quote, formatDateTime }) => {
    const now = new Date();

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <View style={styles.logoContainer}>
                    <Image
                        style={styles.logo}
                        src="data:image/png;base64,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"
                    /></View>

                <Text style={styles.header}>Alpha Car Giants</Text>
                <Text style={{ textAlign: "center", marginBottom: 0 }}>
                    Alpha Car Giants Garage{"\n"}
                    Ngong Rd{"\n"}
                    0711229429
                </Text>

                <View style={styles.horizontalLine} />

                <View style={styles.clientInfo}>
                    <Text>
                        <Text style={{ fontWeight: "bold" }}>To: </Text>
                        {quote.client.name} ({quote.client.phone})
                    </Text>
                    <Text>
                        <Text style={{ fontWeight: "bold" }}>Date: </Text>
                        {formatDateTime(now)}
                    </Text>
                    <Text>
                        <Text style={{ fontWeight: "bold" }}>Quote Number: </Text>
                        #{quote.quotationNumber}
                    </Text>
                </View>

                <Text style={{ fontWeight: "bold", marginBottom: 10 }}>QUOTE</Text>

                <View style={styles.table}>
                    <View style={styles.tableRow}>
                        <Text style={styles.tableColHeader}>QTY</Text>
                        <Text style={styles.tableColHeader}>PARTICULARS</Text>
                        <Text style={styles.tableColHeader}>PRICE</Text>
                        <Text style={styles.tableColHeader}>TOTAL</Text>
                    </View>

                    {quote.items.map((item, i) => (
                        <View style={styles.tableRow} key={i}>
                            <Text style={styles.tableCol}>{item.quantity}</Text>
                            <Text style={styles.tableCol}>{item.item}</Text>
                            <Text style={styles.tableCol}>{item.unitPrice}</Text>
                            <Text style={styles.tableCol}>{item.subTotal}</Text>
                        </View>
                    ))}
                    <View style={styles.tableRow}>
                        <View style={[styles.tableCol, { width: "75%", fontWeight: 'bold', textAlign: 'right' }]}>
                            <Text>Grand Total</Text>
                        </View>
                        <View style={[styles.tableCol, { width: "25%", fontWeight: 'bold' }]}>
                            <Text>KES {quote.total}</Text>
                        </View>
                    </View>
                </View>



                <View style={{ marginTop: 20, textAlign: "center" }}>
                    <Text>You were served by <Text style={{ fontWeight: "bold" }}>{quote.user.name}</Text></Text>
                    <Text style={{ marginTop: 10, fontWeight: "bold" }}>THANK YOU FOR YOUR BUSINESS</Text>
                </View>

                <Text style={styles.footer}>Generated on {formatDateTime(now)}</Text>
            </Page>
        </Document>
    );
};

export default QuoteDocument;
