-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: localhost    Database: infosys_project_ai
-- ------------------------------------------------------
-- Server version	8.0.43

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
-- Table structure for table `agents`
--

DROP TABLE IF EXISTS `agents`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `agents` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `availability` varchar(255) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `specialization` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_gf3urm8ev1d5nr5lpio00iqpc` (`username`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `agents`
--

LOCK TABLES `agents` WRITE;
/*!40000 ALTER TABLE `agents` DISABLE KEYS */;
INSERT INTO `agents` VALUES (3,'Available','Hyderabad','Harshit','Life Insurance','harshit123','kharshitcodes@gmail.com'),(4,'Busy','Bangalore','Manasa','Health Insurance','manasa001','manasaganoju27@gmail.com'),(5,'Available','Mumbai','Aarav Mehta','Life Insurance','aaravm01','aarav.mehta@example.com'),(6,'Busy','Delhi','Riya Sharma','Health Insurance','riya_s','riya.sharma@example.com');
/*!40000 ALTER TABLE `agents` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `appointments`
--

DROP TABLE IF EXISTS `appointments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `appointments` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `agent_id` bigint NOT NULL,
  `appointment_date` date NOT NULL,
  `customer_id` bigint NOT NULL,
  `reason` varchar(255) NOT NULL,
  `status` enum('SCHEDULED','PENDING','CONFIRMED','CANCELLED','EXPIRED','COMPLETED') NOT NULL,
  `time_slot` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `appointments`
--

LOCK TABLES `appointments` WRITE;
/*!40000 ALTER TABLE `appointments` DISABLE KEYS */;
INSERT INTO `appointments` VALUES (1,1,'2025-11-27',1,'health','CONFIRMED','11:00 AM - 12:00 PM'),(14,3,'2025-11-21',7,'bike','CANCELLED','11:00 AM - 12:00 PM'),(16,3,'2025-11-20',11,'vsd','EXPIRED','12:00 PM - 1:00 PM'),(17,3,'2025-11-20',11,'vsd','CANCELLED','12:00 PM - 1:00 PM'),(18,3,'2025-11-20',11,'vsdcx cx xc  cx','CANCELLED','12:00 PM - 1:00 PM'),(20,3,'2025-11-21',11,'general appointment','EXPIRED','09:00'),(21,3,'2025-12-01',11,'Policy discussion','CANCELLED','00:00'),(22,3,'2024-12-21',11,'Policy discussion','CANCELLED','09:00'),(23,3,'2025-12-06',11,'Policy discussion','CANCELLED','09:00'),(24,3,'2025-12-21',11,'Policy discussion','CANCELLED','00:00'),(25,3,'2025-12-21',11,'Policy discussion','CANCELLED','19:00'),(26,3,'2025-12-21',11,'Policy discussion','CANCELLED','20:00'),(27,3,'2023-12-21',11,'Policy discussion','CANCELLED','19:00'),(28,3,'2024-12-21',11,'Policy discussion','EXPIRED','19:00'),(29,3,'2025-12-21',11,'null','CANCELLED','19:00');
/*!40000 ALTER TABLE `appointments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `claims`
--

DROP TABLE IF EXISTS `claims`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `claims` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `claim_amount` double DEFAULT NULL,
  `claim_type` varchar(255) NOT NULL,
  `customer_id` bigint NOT NULL,
  `description` text,
  `filed_date` datetime(6) NOT NULL,
  `policy_id` bigint NOT NULL,
  `processed_date` datetime(6) DEFAULT NULL,
  `remarks` text,
  `status` enum('PENDING','UNDER_REVIEW','APPROVED','REJECTED','SETTLED') NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `claims`
--

LOCK TABLES `claims` WRITE;
/*!40000 ALTER TABLE `claims` DISABLE KEYS */;
/*!40000 ALTER TABLE `claims` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notification`
--

DROP TABLE IF EXISTS `notification`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notification` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `message` varchar(255) DEFAULT NULL,
  `read_flag` bit(1) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKnk4ftb5am9ubmkv1661h15ds9` (`user_id`),
  CONSTRAINT `FKnk4ftb5am9ubmkv1661h15ds9` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notification`
--

LOCK TABLES `notification` WRITE;
/*!40000 ALTER TABLE `notification` DISABLE KEYS */;
/*!40000 ALTER TABLE `notification` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `policy`
--

DROP TABLE IF EXISTS `policy`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `policy` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `active` bit(1) NOT NULL,
  `coverage_amount` double DEFAULT NULL,
  `created_date` date DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `duration_in_years` int DEFAULT NULL,
  `policy_name` varchar(255) DEFAULT NULL,
  `policy_type` varchar(255) DEFAULT NULL,
  `premium_amount` double DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `policy`
--

LOCK TABLES `policy` WRITE;
/*!40000 ALTER TABLE `policy` DISABLE KEYS */;
INSERT INTO `policy` VALUES (1,_binary '',500000,'2025-11-16','Comprehensive Health Insurance covering hospitalization, emergency care, and OPD.',5,'Health Shield Plus','Health Insurance',12000),(2,_binary '',1000000,'2025-11-16','Guaranteed protection with maturity benefits and accidental coverage.',10,'Life Secure Plan','Life Insurance',15000);
/*!40000 ALTER TABLE `policy` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `support_tickets`
--

DROP TABLE IF EXISTS `support_tickets`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `support_tickets` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `assigned_to` bigint DEFAULT NULL,
  `created_date` datetime(6) NOT NULL,
  `customer_id` bigint NOT NULL,
  `description` text,
  `issue_category` varchar(255) NOT NULL,
  `priority` varchar(255) NOT NULL,
  `resolution` text,
  `resolved_date` datetime(6) DEFAULT NULL,
  `status` enum('OPEN','IN_PROGRESS','RESOLVED','CLOSED') NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `support_tickets`
--

LOCK TABLES `support_tickets` WRITE;
/*!40000 ALTER TABLE `support_tickets` DISABLE KEYS */;
/*!40000 ALTER TABLE `support_tickets` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_policy`
--

DROP TABLE IF EXISTS `user_policy`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_policy` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `purchase_date` date DEFAULT NULL,
  `status` enum('PENDING_AGENT_CONFIRMATION','ACTIVE','CANCELLED') DEFAULT NULL,
  `agent_id` bigint DEFAULT NULL,
  `policy_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK62868k939uv60sewf3w8see3p` (`agent_id`),
  KEY `FKnp0ave1doxvith8nw4494y94` (`policy_id`),
  KEY `FKknv2wkhwcanp3y52135wmokj1` (`user_id`),
  CONSTRAINT `FK62868k939uv60sewf3w8see3p` FOREIGN KEY (`agent_id`) REFERENCES `agents` (`id`),
  CONSTRAINT `FKknv2wkhwcanp3y52135wmokj1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FKnp0ave1doxvith8nw4494y94` FOREIGN KEY (`policy_id`) REFERENCES `policy` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_policy`
--

LOCK TABLES `user_policy` WRITE;
/*!40000 ALTER TABLE `user_policy` DISABLE KEYS */;
INSERT INTO `user_policy` VALUES (1,'2025-11-16','PENDING_AGENT_CONFIRMATION',3,1,4),(2,'2025-11-16','PENDING_AGENT_CONFIRMATION',3,1,4),(3,'2025-11-16','ACTIVE',3,1,4),(4,'2025-11-16','ACTIVE',3,1,7),(5,'2025-11-20','ACTIVE',3,1,11);
/*!40000 ALTER TABLE `user_policy` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `address` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `role` enum('ADMIN','AGENT','CUSTOMER') NOT NULL,
  `username` varchar(255) NOT NULL,
  `reset_token` varchar(255) DEFAULT NULL,
  `reset_token_expiry` datetime DEFAULT NULL,
  `enabled` bit(1) DEFAULT NULL,
  `verification_token` varchar(255) DEFAULT NULL,
  `verification_token_expiry` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_r43af9ap4edm43mmtq01oddj6` (`username`),
  UNIQUE KEY `UK_7lga138i06veb3enx41uhe5tb` (`verification_token`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (4,NULL,'ganojumanasa@gmail.com','$2a$10$1P9KG.LANRXFpCKDyviK4eAFDxeEo.JUugcYtz8QVQINHS6YvK7mO',NULL,'CUSTOMER','manas',NULL,NULL,NULL,NULL,NULL),(6,NULL,'kharshitcodes@gmail.com','$2a$10$93sQxQOhwgWbmdjL42lVeu1jkVRKkqAbcIsLyegkZZhRiVzIUU1Ci',NULL,'AGENT','harshit123',NULL,NULL,NULL,NULL,NULL),(7,NULL,'ganojumanasa@gmail.com','$2a$10$5U2OqoUaouAhHMoph9dKX.ow8W.L21I0N/rwiCmRdSwpqncePPM9K',NULL,'CUSTOMER','athrav',NULL,NULL,NULL,NULL,NULL),(8,'4-54-125 maqdum nagar jagathgiri gutta','ganojumanasa@gmail.com','$2a$10$LjUqc.GWsuuSDMrWjU5QV.QCxcfet9q3cxPxZldU0YidnSQQqCVdK','6281970152','CUSTOMER','manuu',NULL,NULL,NULL,NULL,NULL),(9,'4-54-125 maqdum nagar jagathgiri gutta','ganojumanasa@gmail.com','$2a$10$9I07FEF7TtsN2KIbSDhkIOCiJd74/evcaQDPg18ug8NBxvKPBCUum','6281970152','CUSTOMER','manasaa',NULL,NULL,_binary '\0','2eb6aefd-a1d1-49ed-84e9-79411e8de6c3','2025-11-17 11:37:17.418445'),(11,'Harry Potter','kharshit242lnct@gmail.com','$2a$10$aS7kpU5V7zGjjJgqguqiLO8z4MHqIDUiVTdNiDJoT6Y62ZUUQcc/a','8340152530','CUSTOMER','kharshit242',NULL,NULL,_binary '\0','ccd2bb8f-ceb7-4fa8-b828-001d1266b731','2025-11-19 11:25:43.508287'),(12,NULL,'admin@example.com','$2a$10$CwTycUXWue0Thq9StjUM0uJ8rF7r2Hgvk5J6uY4Q0C7E5aW0u5e7e',NULL,'ADMIN','Admin',NULL,NULL,_binary '','6aa7305e-cc4e-11f0-ac45-f80dac29a172','2025-11-28 17:06:01.000000'),(15,NULL,'admin1@example.com','$2a$10$aS7kpU5V7zGjjJgqguqiLO8z4MHqIDUiVTdNiDJoT6Y62ZUUQcc/a',NULL,'ADMIN','Admin1',NULL,NULL,_binary '','951339c1-cc65-11f0-ac45-f80dac29a172','2025-11-28 19:51:51.000000'),(16,NULL,'admin1@example.com','$2a$12$NMeeLJ.heGc6LjHERqrAeePSzoDPHluRh8cgWgBhxZ7r0tz.81Ny2',NULL,'ADMIN','SuperAdmin',NULL,NULL,_binary '','2ad74a9f-cc66-11f0-ac45-f80dac29a172','2025-11-28 19:56:02.000000');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-04 18:46:59
