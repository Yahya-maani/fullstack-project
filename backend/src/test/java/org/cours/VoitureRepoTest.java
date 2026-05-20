package org.cours;

import org.cours.modele.Voiture;
import org.cours.modele.VoitureRepo;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.test.context.ActiveProfiles;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
public class VoitureRepoTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private VoitureRepo voitureRepo;

    @Test
    public void testAjouterVoiture() {
        Voiture voiture = new Voiture("MiolaCar", "Uber", "Blanche", "M-2020", 2021, 180000, null);
        entityManager.persistAndFlush(voiture);
        assertThat(voiture.getId()).isNotNull();
    }

    @Test
    public void testSupprimerVoiture() {
        Voiture v1 = new Voiture("MiolaCar", "Uber", "Blanche", "M-2020", 2021, 180000, null);
        Voiture v2 = new Voiture("MiniCooper", "Uber", "Rouge", "C-2020", 2021, 180000, null);
        entityManager.persistAndFlush(v1);
        entityManager.persistAndFlush(v2);
        voitureRepo.deleteAll();
        assertThat(voitureRepo.findAll()).isEmpty();
    }

    @Test
    public void testFindByMarque() {
        Voiture v1 = new Voiture("Toyota", "Corolla", "Grise", "A-1", 2018, 95000, null);
        Voiture v2 = new Voiture("Toyota", "Camry", "Noire", "A-2", 2019, 120000, null);
        entityManager.persist(v1);
        entityManager.persist(v2);
        entityManager.flush();
        
        assertThat(voitureRepo.findByMarque("Toyota")).hasSize(2);
    }
}