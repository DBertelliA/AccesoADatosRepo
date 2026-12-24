package com.accesodatos.Tema1.EjercicioGuaradarInfoEnFicheros;

import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
import java.util.Scanner;

public class GuardarCosas {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            File fileC = new File("dani\\src\\main\\java\\com\\accesodatos\\Tema1\\EjercicioGuaradarInfoEnFicheros\\EnDondeSeGuarda.txt");
            fileC.createNewFile();

            BufferedWriter bf = new BufferedWriter(new FileWriter(fileC));

            System.out.println("Escribe algo");
            String st = "1";
            while(!st.isEmpty()) {
                st = sc.nextLine();
                bf.write(st);
                bf.newLine();
            }

            bf.flush();
            bf.close();

            System.out.println("Se ha escrito eso en el fichero");

        }catch (Exception e){
            System.err.println(e);
        }





    }
}
