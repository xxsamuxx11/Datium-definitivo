CREATE DATABASE  IF NOT EXISTS `proyecto_samuel` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `proyecto_samuel`;
-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: proyecto_samuel
-- ------------------------------------------------------
-- Server version	8.4.8

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `historial_medico`
--

DROP TABLE IF EXISTS `historial_medico`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `historial_medico` (
  `id_historial` int NOT NULL AUTO_INCREMENT,
  `observaciones` text NOT NULL,
  `resultados` varchar(1000) NOT NULL,
  `informes` varchar(2500) NOT NULL,
  `examenes_id` int DEFAULT NULL,
  `paciente_id` int DEFAULT NULL,
  PRIMARY KEY (`id_historial`),
  KEY `fk_historial_paciente` (`paciente_id`),
  KEY `fk_examenes` (`examenes_id`),
  CONSTRAINT `fk_examenes` FOREIGN KEY (`examenes_id`) REFERENCES `subida_examen` (`id_subida_examen`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_historial_paciente` FOREIGN KEY (`paciente_id`) REFERENCES `paciente` (`id_paciente`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `historial_medico`
--

LOCK TABLES `historial_medico` WRITE;
/*!40000 ALTER TABLE `historial_medico` DISABLE KEYS */;
INSERT INTO `historial_medico` VALUES (2,'Paciente con presion alta','Tension arterial 140/90','Se recomienda reposo',NULL,1),(3,'Paciente con presion alta','Tension arterial 140/90','Se recomienda reposo',NULL,1),(4,'Paciente con presion alta','Tension arterial 140/90','Se recomienda reposo',NULL,1),(5,'Paciente con presion alta','Tension arterial 140/90','Se recomienda reposo',NULL,1),(6,'Paciente con presion alta','Tension arterial 140/90','Se recomienda reposo',NULL,1);
/*!40000 ALTER TABLE `historial_medico` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `informes`
--

DROP TABLE IF EXISTS `informes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `informes` (
  `id_informe` int NOT NULL AUTO_INCREMENT,
  `fecha` date NOT NULL,
  `contenido` text NOT NULL,
  `historial_id` int DEFAULT NULL,
  PRIMARY KEY (`id_informe`),
  KEY `fk_historial_informes` (`historial_id`),
  CONSTRAINT `fk_historial_informes` FOREIGN KEY (`historial_id`) REFERENCES `historial_medico` (`id_historial`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `informes`
--

LOCK TABLES `informes` WRITE;
/*!40000 ALTER TABLE `informes` DISABLE KEYS */;
INSERT INTO `informes` VALUES (2,'2026-06-24','Informe de control mensual sin novedades',2),(3,'2026-06-24','Informe de control mensual sin novedades',2),(4,'2026-06-24','Informe de control mensual sin novedades',2);
/*!40000 ALTER TABLE `informes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `paciente`
--

DROP TABLE IF EXISTS `paciente`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `paciente` (
  `id_paciente` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(45) NOT NULL,
  `identificacion` int NOT NULL,
  `tipo_identificacion` char(2) NOT NULL,
  `direccion` varchar(40) NOT NULL,
  `telefono` varchar(15) DEFAULT NULL,
  `usuario_id` int DEFAULT NULL,
  `correo` varchar(320) DEFAULT NULL,
  PRIMARY KEY (`id_paciente`),
  KEY `fk_pacientes` (`usuario_id`),
  CONSTRAINT `fk_pacientes` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `paciente`
--

LOCK TABLES `paciente` WRITE;
/*!40000 ALTER TABLE `paciente` DISABLE KEYS */;
INSERT INTO `paciente` VALUES (1,'Carlos Lopez',12345678,'CC','Calle 5 # 10-20','3212268993',1,'carlos@email.com'),(2,'Juan Garcia',87654321,'CC','Calle 10 # 5-30','3109876543',2,'juan@email.com'),(3,'Carlos Lopez',12345678,'CC','Calle 5 # 10-20','3212268993',1,'carlos@email.com'),(4,'Juan Garcia',87654321,'CC','Calle 10 # 5-30','3109876543',2,'juan@email.com');
/*!40000 ALTER TABLE `paciente` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `personal_medico`
--

DROP TABLE IF EXISTS `personal_medico`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `personal_medico` (
  `medico_id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(60) NOT NULL,
  `identificacion` varchar(11) NOT NULL,
  `telefono` varchar(11) NOT NULL,
  `correo` varchar(255) NOT NULL,
  `especialidad` varchar(100) NOT NULL,
  `usuario_id` int DEFAULT NULL,
  PRIMARY KEY (`medico_id`),
  KEY `fk_personal_medico` (`usuario_id`),
  CONSTRAINT `fk_personal_medico` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `personal_medico`
--

LOCK TABLES `personal_medico` WRITE;
/*!40000 ALTER TABLE `personal_medico` DISABLE KEYS */;
INSERT INTO `personal_medico` VALUES (1,'Ana Gomez','20000001','3109876543','ana@clinica.com','Medicina General',3),(2,'Ana Gomez','20000001','3109876543','ana@clinica.com','Medicina General',3);
/*!40000 ALTER TABLE `personal_medico` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `resultados`
--

DROP TABLE IF EXISTS `resultados`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `resultados` (
  `id_informe` int NOT NULL AUTO_INCREMENT,
  `tipo_examen` varchar(500) NOT NULL,
  `fecha` datetime NOT NULL,
  `contenido` text NOT NULL,
  `historial_id` int DEFAULT NULL,
  PRIMARY KEY (`id_informe`),
  KEY `fk_historial_resultados` (`historial_id`),
  CONSTRAINT `fk_historial_resultados` FOREIGN KEY (`historial_id`) REFERENCES `historial_medico` (`id_historial`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `resultados`
--

LOCK TABLES `resultados` WRITE;
/*!40000 ALTER TABLE `resultados` DISABLE KEYS */;
INSERT INTO `resultados` VALUES (1,'Hemograma','2026-06-24 19:00:16','Valores dentro del rango normal',2),(2,'Hemograma','2026-06-24 19:12:21','Valores dentro del rango normal',2);
/*!40000 ALTER TABLE `resultados` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `subida_examen`
--

DROP TABLE IF EXISTS `subida_examen`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `subida_examen` (
  `id_subida_examen` int NOT NULL AUTO_INCREMENT,
  `tipo_examen` varchar(100) NOT NULL,
  `fecha` date NOT NULL,
  `medico_id` int DEFAULT NULL,
  PRIMARY KEY (`id_subida_examen`),
  KEY `fk_subida_examenes` (`medico_id`),
  CONSTRAINT `fk_subida_examenes` FOREIGN KEY (`medico_id`) REFERENCES `personal_medico` (`medico_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subida_examen`
--

LOCK TABLES `subida_examen` WRITE;
/*!40000 ALTER TABLE `subida_examen` DISABLE KEYS */;
INSERT INTO `subida_examen` VALUES (1,'Hemograma','2026-06-24',1);
/*!40000 ALTER TABLE `subida_examen` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id_usuario` int NOT NULL AUTO_INCREMENT,
  `usuario` varchar(45) NOT NULL,
  `contraseña` varchar(50) NOT NULL,
  `rol` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`id_usuario`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'carlos','abc123','paciente'),(2,'juan','123abc','paciente'),(3,'dra.ana','med123','medico'),(4,'carlos','abc123','paciente'),(5,'juan','123abc','paciente'),(6,'dra.ana','med123','medico');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-17 12:16:24
