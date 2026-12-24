package com.accesodatos.Tema1.SerializacionYDeserializacion;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.xml.bind.JAXBContext;
import jakarta.xml.bind.Marshaller;

import java.io.File;

public class SerializacionDeJsonYXml {
    public static void main(String[] args) {
        Persona persona = new Persona(01001,"VITORIA-GASTEIZ","GASTEIZ","VITORIA ALAVA","PAIS VASCO",1 ,59, 42.849,-2.6724);
        try {
            //Para serializar a JSON en java usando ObjectMapper:

            ObjectMapper objectMapper = new ObjectMapper();
            objectMapper.writeValue(new File("dani\\src\\main\\java\\com\\accesodatos\\Tema1\\SerializacionYDeserializacion\\datos\\usuario.json"), persona);
            System.out.println("Parseado un objeto Persona a Json");


            //Para serializar objetos a XML se debe de hacer lo siguiente:
            System.out.println("XML ya?");
            JAXBContext contextoJack = JAXBContext.newInstance(Persona.class);

            Marshaller serializadorXML = contextoJack.createMarshaller();
            serializadorXML.setProperty(Marshaller.JAXB_FORMATTED_OUTPUT, true);

            serializadorXML.marshal(persona ,new File("dani\\src\\main\\java\\com\\accesodatos\\Tema1\\SerializacionYDeserializacion\\datos\\persona.xml"));

            System.out.println("XML hecho");

        } catch (Exception e) {
            System.err.println(e);
        }
    }
}
