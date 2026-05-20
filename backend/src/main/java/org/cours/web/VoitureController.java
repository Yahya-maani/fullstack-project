package org.cours.web;

import org.cours.modele.Voiture;
import org.cours.modele.VoitureRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/voitures")
@CrossOrigin(origins = "http://localhost:3000") 
public class VoitureController {

    @Autowired
    private VoitureRepo voitureRepo;

    @GetMapping
    public Iterable<Voiture> getVoitures() {
        return voitureRepo.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Voiture> getVoitureById(@PathVariable Long id) {
        Optional<Voiture> voiture = voitureRepo.findById(id);
        return voiture.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Voiture> createVoiture(@RequestBody Voiture voiture) {
        Voiture saved = voitureRepo.save(voiture);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Voiture> updateVoiture(@PathVariable Long id, @RequestBody Voiture voitureDetails) {
        Optional<Voiture> optionalVoiture = voitureRepo.findById(id);
        if (optionalVoiture.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        Voiture voiture = optionalVoiture.get();
        voiture.setMarque(voitureDetails.getMarque());
        voiture.setModele(voitureDetails.getModele());
        voiture.setCouleur(voitureDetails.getCouleur());
        voiture.setImmatricule(voitureDetails.getImmatricule());
        voiture.setAnnee(voitureDetails.getAnnee());
        voiture.setPrix(voitureDetails.getPrix());
        return ResponseEntity.ok(voitureRepo.save(voiture));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Voiture> deleteVoiture(@PathVariable Long id) {
        Optional<Voiture> optionalVoiture = voitureRepo.findById(id);
        if (optionalVoiture.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        voitureRepo.deleteById(id);
        return ResponseEntity.ok(optionalVoiture.get());
    }
}