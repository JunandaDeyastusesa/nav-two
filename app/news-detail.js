import { Heading, Text, GluestackUIProvider, Image, ScrollView } from "@gluestack-ui/themed";
import { Header } from "../components";
import { useLocalSearchParams } from "expo-router";

const NewsDetail = () => {
    const params = useLocalSearchParams();
    return (
        <>
            <Header title={"News"} withBack={true} />
            <ScrollView>
                <Image source={{ uri: params.image }} w="$full" h="$200" alt="Image Data" mb={"$2"} />
                <Text px="$3" py="$2">{params.date}</Text>
                <Heading px="$3">{params.title}</Heading>
                <Text mt="$7" px="$3" pb="$4">{params.content}</Text>
            </ScrollView>
        </>
    );
};

export default NewsDetail;

