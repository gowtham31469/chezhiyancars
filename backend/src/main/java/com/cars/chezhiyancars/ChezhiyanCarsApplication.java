package com.cars.chezhiyancars;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class ChezhiyanCarsApplication {

	public static void main(String[] args) {
		SpringApplication.run(ChezhiyanCarsApplication.class, args);
	}

}
