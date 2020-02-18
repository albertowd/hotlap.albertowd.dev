package br.com.albertowd.timingservice.interfaces.rest.runner;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;

public class ResourceListLoader {
  private static Logger logger = Logger.getLogger("ResourceListLoader");

  public static List<String> fromStream(String fileName) {
    List<String> lines = new ArrayList<String>();
    BufferedReader br = null;

    try {
      br = new BufferedReader(new InputStreamReader(ResourceListLoader.class.getClassLoader().getResourceAsStream(fileName), "UTF8"));

      String line;
      while ((line = br.readLine()) != null) {
        lines.add(line);
      }
    } catch (Exception exp) {
      logger.log(Level.SEVERE, exp.getLocalizedMessage(), exp);
    } finally {
      if (null != br) {
        try {
          br.close();
        } catch (Exception exp) {
          logger.log(Level.SEVERE, exp.getLocalizedMessage(), exp);
        }
      }
    }

    return lines;
  }
}
