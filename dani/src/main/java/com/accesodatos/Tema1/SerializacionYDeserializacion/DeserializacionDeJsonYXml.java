package com.accesodatos.Tema1.SerializacionYDeserializacion;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.xml.bind.JAXBContext;
import jakarta.xml.bind.Unmarshaller;

import java.io.File;

public class DeserializacionDeJsonYXml {
    public static void main(String[] args) {
        try {
            //Como dseserializar en JSON
            ObjectMapper mapeador = new ObjectMapper();

            Persona persona = mapeador.readValue(new File("dani\\src\\main\\java\\com\\accesodatos\\Tema1\\SerializacionYDeserializacion\\datos\\usuario.json")
                    ,Persona.class);

            System.out.println(persona);

            //Como deserializar en XML
            JAXBContext contextoJ = JAXBContext.newInstance(Persona.class);

            Unmarshaller unmarsh = contextoJ.createUnmarshaller();
            Persona persona1 = (Persona) unmarsh.unmarshal(
                    new File("dani\\src\\main\\java\\com\\accesodatos\\Tema1\\SerializacionYDeserializacion\\datos\\persona.xml")
            );

            System.out.println(persona1);

        } catch (Exception e) {
            System.err.println(e);
        }
    }
}
