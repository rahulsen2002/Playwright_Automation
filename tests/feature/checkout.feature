@smoke
Feature: Sauce Demo checkout

  Scenario: Cart is empty after an order is completed
    Given I am logged in as an accepted demo user
    When I add "Sauce Labs Backpack" to my cart
    And I continue checkout with valid customer details
    Then the order summary contains "Sauce Labs Backpack"
    When I submit the order
    Then I see the order confirmation
    And the cart is empty

@regression
Scenario: Login rejects an unknown account
  Given I open the Sauce Demo login page
  When I try to log in with username "wrong_user" and password "wrong_password"
  Then I see the login error "Epic sadface: Username and password do not match any user in this service"

@regression
Scenario: Inventory can be sorted from Z to A
  Given I am logged in as an accepted demo user
  When I sort inventory by "za"
  Then the inventory names are in descending alphabetical order

@regression
Scenario: Removing a cart item leaves the cart empty
  Given I am logged in as an accepted demo user
  When I add "Sauce Labs Backpack" to my cart
  And I open the cart
  And I remove the first cart item
  Then the cart is empty

@regression
Scenario: Checkout rejects missing customer details
  Given I am logged in as an accepted demo user
  When I add "Sauce Labs Backpack" to my cart
  And I open checkout without customer details
  Then I see the checkout error "Error: First Name is required"
