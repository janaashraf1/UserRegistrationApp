using System.ComponentModel.DataAnnotations;

namespace UserRegistrationApp.Models
{
    //Stores personal information about a user
    public class Person
    {
        public int Id { get; set; }
        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;
        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;
        [Required]
        [StringLength(20)]
        public string PhoneNumber { get; set; } = string.Empty;
        [Required]
        [Range(0, 100)]
        public int Age { get; set; }
        public ICollection<User> Users { get; set; } = new List<User>();
        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}
