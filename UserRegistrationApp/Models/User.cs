using System.ComponentModel.DataAnnotations;

namespace UserRegistrationApp.Models
{
    public class User
    {
        public int Id { get; set; }
        [Required]
        [StringLength(50)]
        public string Username { get; set; } = string.Empty;
        [Required]
        public string PasswordHash { get; set; } = string.Empty;
        [Required]
        public int PersonId { get; set; }
        public Person Person { get; set; } = null!;
    }
}
