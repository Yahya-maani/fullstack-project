package org.cours.modele;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
//import org.springframework.data.rest.core.annotation.RepositoryRestResource;

import java.util.List;

public interface VoitureRepo extends CrudRepository<Voiture, Long> {

    // Sélectionnez les voitures par marque
    List<Voiture> findByMarque(@Param("marque") String marque);

    // Sélectionnez les voitures par couleur
    List<Voiture> findByCouleur(@Param("couleur") String couleur);

    // Sélectionnez les voitures par modele
    List<Voiture> findByModele(@Param("modele") String modele);

    // Sélectionnez les voitures par année
    List<Voiture> findByAnnee(@Param("annee") int annee);

    // Sélectionnez les voitures par marque et modele
    List<Voiture> findByMarqueAndModele(@Param("marque") String marque, @Param("modele") String modele);

    // Sélectionnez les voitures par marque ou couleur
    List<Voiture> findByMarqueOrCouleur(@Param("marque") String marque, @Param("couleur") String couleur);

    // Sélectionnez les voitures par marque et trier par annee
    List<Voiture> findByMarqueOrderByAnneeAsc(@Param("marque") String marque);

    // Sélectionnez les voitures par marque en utilisant JPQL
    @Query("select v from Voiture v where v.marque = ?1")
    List<Voiture> findByMarqueQuery(String marque);

    // Sélectionnez les voitures dont la marque se termine par un certain suffixe
    @Query("select v from Voiture v where v.marque like %?1")
    List<Voiture> findByMarqueEndsWith(String marque);
}