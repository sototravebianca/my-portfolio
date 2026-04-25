import { ScrollView } from "react-native";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
    return (
        <ScrollView>
            <ProjectCard
            title="ToDo List"
            desc="A simple app that allows you to write down thing you need to do and
            when they're due and allowing you to edit, delete, and complete them as needed."
            img={require("../assets/ToDo List.png")}
            link="https://sototravebianca.github.io/expo-todo-list-test/"
            />
            <ProjectCard
            title="Exercise App"
            desc="An app that shows you different exercises and allows you to time it or set reps."
            img={require("../assets/exerciseapp.png")}
            link="https://sototravebianca.github.io/new-updated-exercise-app/"
            />
            <ProjectCard
            title="Redesigned Mobile App Feature"
            desc="A simple redesign of Instagram's story feature to make it easier for user's to figure out."
            img={require("../assets/redesignedfeature.png")}
            />
        </ScrollView>
    );
}