Feature: Login into the ecommerce website using valid credentials

  Scenario: User logs in with valid credentials
    Given A LOGIN TO the ecommerce website WITH VALID CREDENTIALS "rahulshettyacademy23" and "Learning@830$3mK2"
    When the user should add "zara coat 3" to the shopping cart
    Then Verify that the product "zara coat 3" is added to the shopping cart successfully
    When the user should proceed to checkout and complete the purchase
    Then Verify that the order is placed successfully and the confirmation message is displayed