package com.accesodatos.Tema1.SerializacionYDeserializacion;

import jakarta.xml.bind.annotation.*;

//Para poder meterse con el contenido de xml, la clase debe de estar parametrizada con algunos atributos
//Primero su nombre y luego el modo en el que se va a acceder (en este caso sin necesidad de geters y setters)
@XmlRootElement(name="Persona")
@XmlAccessorType(XmlAccessType.FIELD)
public class Persona {

    //Luego se le puede dar un atributo, que aparecerá al lado del nombre indicando una caratceristica señalada sin estar dentro de los tags de elemntos
    @XmlAttribute
    private int c_postal;

    //Lugeo esto los elementos con sus nombres
    @XmlElement(name = "nombre_poblacion")
    private String nombre_poblacion;

    @XmlElement(name = "nombre_municipio")
    private String nombre_municipio;

    @XmlElement(name = "nombre_provincia")
    private String nombre_provincia;

    @XmlElement(name = "nombre_persona")
    private String nombre_persona;

    @XmlElement(name = "codigo_provincia")
    private int cod_prov;

    @XmlElement(name = "codigo_municipio")
    private int cod_municipio;

    @XmlElement(name = "latitud")
    private double latitud;

    @XmlElement(name = "longitud")
    private double longitud;

    public Persona(){}

    public Persona (int c_postal, String nombre_poblacion, String nombre_municipio, String nombre_provincia, String nombre_persona,int cod_prov, int cod_municipio, double latitud, double longitud){
        this.c_postal = c_postal;
        this.nombre_poblacion = nombre_poblacion;
        this.nombre_municipio = nombre_municipio;
        this.nombre_provincia = nombre_provincia;
        this.nombre_persona = nombre_persona;
        this.cod_prov = cod_prov;
        this.cod_municipio = cod_municipio;
        this.latitud = latitud;
        this.longitud = longitud;
    }

    public int getC_postal() {
        return c_postal;
    }

    public void setC_postal(int c_postal) {
        this.c_postal = c_postal;
    }

    public String getNombre_poblacion() {
        return nombre_poblacion;
    }

    public void setNombre_poblacion(String nombre_poblacion) {
        this.nombre_poblacion = nombre_poblacion;
    }

    public String getNombre_municipio() {
        return nombre_municipio;
    }

    public void setNombre_municipio(String nombre_municipio) {
        this.nombre_municipio = nombre_municipio;
    }

    public String getNombre_provincia() {
        return nombre_provincia;
    }

    public void setNombre_provincia(String nombre_provincia) {
        this.nombre_provincia = nombre_provincia;
    }

    public String getNombre_persona() {
        return nombre_persona;
    }

    public void setNombre_persona(String nombre_persona) {
        this.nombre_persona = nombre_persona;
    }

    public int getCod_prov() {
        return cod_prov;
    }

    public void setCod_prov(int cod_prov) {
        this.cod_prov = cod_prov;
    }

    public int getCod_municipio() {
        return cod_municipio;
    }

    public void setCod_municipio(int cod_municipio) {
        this.cod_municipio = cod_municipio;
    }

    public double getLatitud() {
        return latitud;
    }

    public void setLatitud(int latitud) {
        this.latitud = latitud;
    }

    public double getLongitud() {
        return longitud;
    }

    public void setLongitud(int longitud) {
        this.longitud = longitud;
    }

    @Override
    public String toString() {
        return "\nPersona" +
                "c_postal=" + c_postal +
                ", nombre_poblacion='" + nombre_poblacion + '\n' +
                ", nombre_municipio='" + nombre_municipio + '\n' +
                ", nombre_provincia='" + nombre_provincia + '\n' +
                ", cod_prov=" + cod_prov + '\n' +
                ", cod_municipio=" + cod_municipio + '\n' +
                ", latitud=" + latitud + '\n' +
                ", longitud=" + longitud +
                '\n';
    }
}
